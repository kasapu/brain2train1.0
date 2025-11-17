import { Controller, Get, Post, Patch, Param, Body, Query, UseGuards } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth, ApiQuery } from '@nestjs/swagger';
import { AssessmentsService } from './assessments.service';
import { CreateAssessmentDto } from './dto/create-assessment.dto';
import { CreateAssessmentTemplateDto } from './dto/create-assessment-template.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { CurrentUser } from '../auth/decorators/current-user.decorator';
import { User } from '../users/entities/user.entity';

@ApiTags('Assessments')
@Controller('assessments')
@UseGuards(JwtAuthGuard)
@ApiBearerAuth()
export class AssessmentsController {
  constructor(private readonly assessmentsService: AssessmentsService) {}

  // Templates
  @Post('templates')
  @ApiOperation({ summary: 'Create assessment template' })
  createTemplate(@Body() createDto: CreateAssessmentTemplateDto) {
    return this.assessmentsService.createTemplate(createDto);
  }

  @Get('templates')
  @ApiOperation({ summary: 'Get all templates' })
  findAllTemplates() {
    return this.assessmentsService.findAllTemplates();
  }

  @Get('templates/:id')
  @ApiOperation({ summary: 'Get template by ID' })
  findTemplateById(@Param('id') id: string) {
    return this.assessmentsService.findTemplateById(id);
  }

  // Assessments
  @Post()
  @ApiOperation({ summary: 'Create assessment' })
  createAssessment(@Body() createDto: CreateAssessmentDto) {
    return this.assessmentsService.createAssessment(createDto);
  }

  @Get()
  @ApiOperation({ summary: 'Get all assessments' })
  @ApiQuery({ name: 'projectId', required: false })
  findAllAssessments(@Query('projectId') projectId?: string) {
    return this.assessmentsService.findAllAssessments(projectId);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get assessment by ID' })
  findAssessmentById(@Param('id') id: string) {
    return this.assessmentsService.findAssessmentById(id);
  }

  @Post(':id/start')
  @ApiOperation({ summary: 'Start assessment' })
  startAssessment(@Param('id') id: string) {
    return this.assessmentsService.startAssessment(id);
  }

  @Post(':id/complete')
  @ApiOperation({ summary: 'Complete assessment' })
  completeAssessment(@Param('id') id: string) {
    return this.assessmentsService.completeAssessment(id);
  }

  @Post(':id/responses')
  @ApiOperation({ summary: 'Submit response to question' })
  submitResponse(
    @Param('id') assessmentId: string,
    @Body() body: { questionId: string; value: any },
    @CurrentUser() user: User,
  ) {
    return this.assessmentsService.submitResponse(
      assessmentId,
      body.questionId,
      body.value,
      user.id,
    );
  }
}
