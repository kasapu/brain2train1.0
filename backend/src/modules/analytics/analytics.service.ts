import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, Between } from 'typeorm';
import { Assessment } from '../assessments/entities/assessment.entity';
import { Project } from '../projects/entities/project.entity';

@Injectable()
export class AnalyticsService {
  constructor(
    @InjectRepository(Assessment)
    private assessmentRepository: Repository<Assessment>,
    @InjectRepository(Project)
    private projectRepository: Repository<Project>,
  ) {}

  async getTrends(organizationId?: string, days: number = 30) {
    const startDate = new Date();
    startDate.setDate(startDate.getDate() - days);

    const assessments = await this.assessmentRepository.find({
      where: {
        createdAt: Between(startDate, new Date()),
      },
      relations: ['project'],
    });

    const filteredAssessments = organizationId
      ? assessments.filter(a => a.project?.organizationId === organizationId)
      : assessments;

    // Group by date
    const byDate = filteredAssessments.reduce((acc, assessment) => {
      const date = assessment.createdAt.toISOString().split('T')[0];
      if (!acc[date]) {
        acc[date] = { count: 0, totalScore: 0, assessments: 0 };
      }
      acc[date].count++;
      if (assessment.score) {
        acc[date].totalScore += assessment.score;
        acc[date].assessments++;
      }
      return acc;
    }, {});

    return Object.entries(byDate).map(([date, data]: [string, any]) => ({
      date,
      count: data.count,
      averageScore: data.assessments > 0 ? data.totalScore / data.assessments : 0,
    }));
  }

  async getPerformanceMetrics(projectId: string) {
    const project = await this.projectRepository.findOne({
      where: { id: projectId },
      relations: ['assessments'],
    });

    if (!project) {
      return null;
    }

    const completedAssessments = project.assessments?.filter(a => a.status === 'completed') || [];

    const averageScore = completedAssessments.length > 0
      ? completedAssessments.reduce((sum, a) => sum + (a.score || 0), 0) / completedAssessments.length
      : 0;

    const scoreDistribution = {
      excellent: completedAssessments.filter(a => a.score >= 80).length,
      good: completedAssessments.filter(a => a.score >= 60 && a.score < 80).length,
      fair: completedAssessments.filter(a => a.score >= 40 && a.score < 60).length,
      poor: completedAssessments.filter(a => a.score < 40).length,
    };

    return {
      totalAssessments: project.assessments?.length || 0,
      completedAssessments: completedAssessments.length,
      averageScore,
      scoreDistribution,
    };
  }

  async getBenchmarkComparison(assessmentId: string) {
    const assessment = await this.assessmentRepository.findOne({
      where: { id: assessmentId },
      relations: ['template'],
    });

    if (!assessment) {
      return null;
    }

    // Get all assessments of the same type
    const similarAssessments = await this.assessmentRepository.find({
      where: {
        templateId: assessment.templateId,
        status: 'completed',
      },
    });

    const scores = similarAssessments
      .filter(a => a.score !== null)
      .map(a => a.score);

    const averageScore = scores.reduce((sum, score) => sum + score, 0) / scores.length || 0;

    const percentile = scores.filter(score => score <= assessment.score).length / scores.length * 100;

    return {
      currentScore: assessment.score,
      industryAverage: averageScore,
      percentile,
      totalComparisons: scores.length,
    };
  }
}
