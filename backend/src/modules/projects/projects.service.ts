import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Project } from './entities/project.entity';
import { CreateProjectDto } from './dto/create-project.dto';

@Injectable()
export class ProjectsService {
  constructor(
    @InjectRepository(Project)
    private projectRepository: Repository<Project>,
  ) {}

  async create(createDto: CreateProjectDto, userId: string) {
    const project = this.projectRepository.create({
      ...createDto,
      createdById: userId,
    });
    return this.projectRepository.save(project);
  }

  async findAll(organizationId?: string) {
    const where = organizationId ? { organizationId } : {};
    return this.projectRepository.find({
      where,
      relations: ['organization', 'createdBy', 'assessments', 'reports'],
      order: { createdAt: 'DESC' },
    });
  }

  async findOne(id: string) {
    const project = await this.projectRepository.findOne({
      where: { id },
      relations: ['organization', 'createdBy', 'assessments', 'reports'],
    });

    if (!project) {
      throw new NotFoundException('Project not found');
    }

    return project;
  }

  async update(id: string, updateData: Partial<Project>) {
    const project = await this.findOne(id);
    Object.assign(project, updateData);
    return this.projectRepository.save(project);
  }

  async remove(id: string) {
    const project = await this.findOne(id);
    await this.projectRepository.softDelete(id);
    return { message: 'Project deleted successfully' };
  }

  async getStats(projectId: string) {
    const project = await this.findOne(projectId);

    return {
      totalAssessments: project.assessments?.length || 0,
      completedAssessments: project.assessments?.filter(a => a.status === 'completed').length || 0,
      totalReports: project.reports?.length || 0,
      projectStatus: project.status,
    };
  }
}
