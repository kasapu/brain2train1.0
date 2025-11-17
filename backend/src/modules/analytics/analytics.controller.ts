import { Controller, Get, Query, Param, UseGuards } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth, ApiQuery } from '@nestjs/swagger';
import { AnalyticsService } from './analytics.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

@ApiTags('Analytics')
@Controller('analytics')
@UseGuards(JwtAuthGuard)
@ApiBearerAuth()
export class AnalyticsController {
  constructor(private readonly analyticsService: AnalyticsService) {}

  @Get('trends')
  @ApiOperation({ summary: 'Get analytics trends' })
  @ApiQuery({ name: 'organizationId', required: false })
  @ApiQuery({ name: 'days', required: false })
  getTrends(
    @Query('organizationId') organizationId?: string,
    @Query('days') days?: number,
  ) {
    return this.analyticsService.getTrends(organizationId, days);
  }

  @Get('performance/:projectId')
  @ApiOperation({ summary: 'Get performance metrics for project' })
  getPerformanceMetrics(@Param('projectId') projectId: string) {
    return this.analyticsService.getPerformanceMetrics(projectId);
  }

  @Get('benchmark/:assessmentId')
  @ApiOperation({ summary: 'Get benchmark comparison for assessment' })
  getBenchmarkComparison(@Param('assessmentId') assessmentId: string) {
    return this.analyticsService.getBenchmarkComparison(assessmentId);
  }
}
