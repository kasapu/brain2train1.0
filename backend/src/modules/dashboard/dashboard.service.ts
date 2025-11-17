import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Organization } from '../organizations/entities/organization.entity';
import { Project } from '../projects/entities/project.entity';
import { Assessment } from '../assessments/entities/assessment.entity';
import { User } from '../users/entities/user.entity';

@Injectable()
export class DashboardService {
  constructor(
    @InjectRepository(Organization)
    private organizationRepository: Repository<Organization>,
    @InjectRepository(Project)
    private projectRepository: Repository<Project>,
    @InjectRepository(Assessment)
    private assessmentRepository: Repository<Assessment>,
    @InjectRepository(User)
    private userRepository: Repository<User>,
  ) {}

  async getOverview(organizationId?: string) {
    const where = organizationId ? { organizationId } : {};

    const [totalOrganizations, totalProjects, totalAssessments, totalUsers] = await Promise.all([
      organizationId ? 1 : this.organizationRepository.count(),
      this.projectRepository.count({ where }),
      this.assessmentRepository.count(),
      this.userRepository.count({ where }),
    ]);

    const activeProjects = await this.projectRepository.count({
      where: { ...where, status: 'active' },
    });

    const completedAssessments = await this.assessmentRepository.count({
      where: { status: 'completed' },
    });

    return {
      totalOrganizations,
      totalProjects,
      totalAssessments,
      totalUsers,
      activeProjects,
      completedAssessments,
    };
  }

  async getRecentActivity(organizationId?: string, limit: number = 10) {
    const where = organizationId ? { organizationId } : {};

    const recentProjects = await this.projectRepository.find({
      where,
      relations: ['organization', 'createdBy'],
      order: { createdAt: 'DESC' },
      take: limit,
    });

    const recentAssessments = await this.assessmentRepository.find({
      relations: ['project', 'template'],
      order: { createdAt: 'DESC' },
      take: limit,
    });

    return {
      recentProjects,
      recentAssessments,
    };
  }

  async getProjectStatistics(organizationId?: string) {
    const where = organizationId ? { organizationId } : {};

    const projects = await this.projectRepository.find({ where });

    const byStatus = projects.reduce((acc, project) => {
      acc[project.status] = (acc[project.status] || 0) + 1;
      return acc;
    }, {});

    return {
      total: projects.length,
      byStatus,
    };
  }

  async getAssessmentStatistics() {
    const assessments = await this.assessmentRepository.find({
      relations: ['template'],
    });

    const byStatus = assessments.reduce((acc, assessment) => {
      acc[assessment.status] = (acc[assessment.status] || 0) + 1;
      return acc;
    }, {});

    const byType = assessments.reduce((acc, assessment) => {
      const type = assessment.template?.type || 'unknown';
      acc[type] = (acc[type] || 0) + 1;
      return acc;
    }, {});

    const averageScore = assessments
      .filter(a => a.score !== null)
      .reduce((sum, a) => sum + a.score, 0) / assessments.filter(a => a.score !== null).length || 0;

    return {
      total: assessments.length,
      byStatus,
      byType,
      averageScore,
    };
  }
}
