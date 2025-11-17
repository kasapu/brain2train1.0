import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Report } from './entities/report.entity';
import { Project } from '../projects/entities/project.entity';
import { ReportStatus, ReportType } from '../../common/enums';

@Injectable()
export class ReportsService {
  constructor(
    @InjectRepository(Report)
    private reportRepository: Repository<Report>,
    @InjectRepository(Project)
    private projectRepository: Repository<Project>,
  ) {}

  async generateReport(projectId: string, type: ReportType, userId: string) {
    const project = await this.projectRepository.findOne({
      where: { id: projectId },
      relations: ['assessments', 'assessments.responses'],
    });

    if (!project) {
      throw new NotFoundException('Project not found');
    }

    const report = this.reportRepository.create({
      title: `${type} - ${project.name}`,
      type,
      projectId,
      generatedById: userId,
      status: ReportStatus.GENERATING,
    });

    await this.reportRepository.save(report);

    // Generate report content asynchronously
    this.generateReportContent(report.id, project);

    return report;
  }

  private async generateReportContent(reportId: string, project: Project) {
    try {
      const report = await this.reportRepository.findOne({ where: { id: reportId } });

      if (!report) return;

      // Generate content based on assessments
      const content = {
        executiveSummary: this.generateExecutiveSummary(project),
        findings: this.generateFindings(project),
        recommendations: this.generateRecommendations(project),
        charts: this.generateCharts(project),
      };

      const chartData = this.generateChartData(project);

      report.content = content;
      report.chartData = chartData;
      report.status = ReportStatus.READY;
      report.generatedAt = new Date();

      await this.reportRepository.save(report);
    } catch (error) {
      const report = await this.reportRepository.findOne({ where: { id: reportId } });
      if (report) {
        report.status = ReportStatus.FAILED;
        await this.reportRepository.save(report);
      }
    }
  }

  private generateExecutiveSummary(project: Project): string {
    const totalAssessments = project.assessments?.length || 0;
    const completedAssessments = project.assessments?.filter(a => a.status === 'completed').length || 0;

    return `Project "${project.name}" has ${totalAssessments} assessments, with ${completedAssessments} completed.
    The overall project is in ${project.status} status.`;
  }

  private generateFindings(project: Project): any[] {
    return project.assessments?.map(assessment => ({
      assessmentName: assessment.name,
      score: assessment.score,
      status: assessment.status,
      insights: assessment.insights,
    })) || [];
  }

  private generateRecommendations(project: Project): any[] {
    const recommendations = [];

    project.assessments?.forEach(assessment => {
      if (assessment.insights?.recommendations) {
        recommendations.push(...assessment.insights.recommendations);
      }
    });

    return recommendations;
  }

  private generateCharts(project: Project): any[] {
    return [
      {
        type: 'bar',
        title: 'Assessment Scores',
        data: project.assessments?.map(a => ({
          name: a.name,
          score: a.score || 0,
        })) || [],
      },
    ];
  }

  private generateChartData(project: Project): any {
    return {
      scores: project.assessments?.map(a => a.score || 0) || [],
      labels: project.assessments?.map(a => a.name) || [],
    };
  }

  async findAll(projectId?: string) {
    const where = projectId ? { projectId } : {};
    return this.reportRepository.find({
      where,
      relations: ['project', 'generatedBy'],
      order: { createdAt: 'DESC' },
    });
  }

  async findOne(id: string) {
    const report = await this.reportRepository.findOne({
      where: { id },
      relations: ['project', 'generatedBy'],
    });

    if (!report) {
      throw new NotFoundException('Report not found');
    }

    return report;
  }
}
