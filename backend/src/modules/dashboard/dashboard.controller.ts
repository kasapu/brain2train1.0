import { Controller, Get, Query, UseGuards } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth, ApiQuery } from '@nestjs/swagger';
import { DashboardService } from './dashboard.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

@ApiTags('Dashboard')
@Controller('dashboard')
@UseGuards(JwtAuthGuard)
@ApiBearerAuth()
export class DashboardController {
  constructor(private readonly dashboardService: DashboardService) {}

  @Get('overview')
  @ApiOperation({ summary: 'Get dashboard overview statistics' })
  @ApiQuery({ name: 'organizationId', required: false })
  getOverview(@Query('organizationId') organizationId?: string) {
    return this.dashboardService.getOverview(organizationId);
  }

  @Get('activity')
  @ApiOperation({ summary: 'Get recent activity' })
  @ApiQuery({ name: 'organizationId', required: false })
  @ApiQuery({ name: 'limit', required: false })
  getRecentActivity(
    @Query('organizationId') organizationId?: string,
    @Query('limit') limit?: number,
  ) {
    return this.dashboardService.getRecentActivity(organizationId, limit);
  }

  @Get('projects/statistics')
  @ApiOperation({ summary: 'Get project statistics' })
  @ApiQuery({ name: 'organizationId', required: false })
  getProjectStatistics(@Query('organizationId') organizationId?: string) {
    return this.dashboardService.getProjectStatistics(organizationId);
  }

  @Get('assessments/statistics')
  @ApiOperation({ summary: 'Get assessment statistics' })
  getAssessmentStatistics() {
    return this.dashboardService.getAssessmentStatistics();
  }
}
