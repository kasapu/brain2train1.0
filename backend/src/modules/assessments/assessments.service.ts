import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Assessment } from './entities/assessment.entity';
import { AssessmentTemplate } from './entities/assessment-template.entity';
import { Question } from './entities/question.entity';
import { Response } from './entities/response.entity';
import { CreateAssessmentDto } from './dto/create-assessment.dto';
import { CreateAssessmentTemplateDto } from './dto/create-assessment-template.dto';
import { AssessmentStatus } from '../../common/enums';

@Injectable()
export class AssessmentsService {
  constructor(
    @InjectRepository(Assessment)
    private assessmentRepository: Repository<Assessment>,
    @InjectRepository(AssessmentTemplate)
    private templateRepository: Repository<AssessmentTemplate>,
    @InjectRepository(Question)
    private questionRepository: Repository<Question>,
    @InjectRepository(Response)
    private responseRepository: Repository<Response>,
  ) {}

  // Template Management
  async createTemplate(createDto: CreateAssessmentTemplateDto) {
    const template = this.templateRepository.create(createDto);
    return this.templateRepository.save(template);
  }

  async findAllTemplates() {
    return this.templateRepository.find({
      relations: ['questions'],
      where: { isActive: true },
      order: { createdAt: 'DESC' },
    });
  }

  async findTemplateById(id: string) {
    const template = await this.templateRepository.findOne({
      where: { id },
      relations: ['questions'],
    });

    if (!template) {
      throw new NotFoundException('Template not found');
    }

    return template;
  }

  // Assessment Management
  async createAssessment(createDto: CreateAssessmentDto) {
    const template = await this.findTemplateById(createDto.templateId);

    const assessment = this.assessmentRepository.create({
      ...createDto,
      status: AssessmentStatus.NOT_STARTED,
    });

    return this.assessmentRepository.save(assessment);
  }

  async findAllAssessments(projectId?: string) {
    const where = projectId ? { projectId } : {};
    return this.assessmentRepository.find({
      where,
      relations: ['project', 'template', 'assignedTo', 'responses'],
      order: { createdAt: 'DESC' },
    });
  }

  async findAssessmentById(id: string) {
    const assessment = await this.assessmentRepository.findOne({
      where: { id },
      relations: ['project', 'template', 'assignedTo', 'responses', 'responses.question'],
    });

    if (!assessment) {
      throw new NotFoundException('Assessment not found');
    }

    return assessment;
  }

  async startAssessment(id: string) {
    const assessment = await this.findAssessmentById(id);
    assessment.status = AssessmentStatus.IN_PROGRESS;
    assessment.startedAt = new Date();
    return this.assessmentRepository.save(assessment);
  }

  async completeAssessment(id: string) {
    const assessment = await this.findAssessmentById(id);

    // Calculate score based on responses
    const score = await this.calculateScore(id);

    assessment.status = AssessmentStatus.COMPLETED;
    assessment.completedAt = new Date();
    assessment.score = score;

    // Generate insights
    assessment.insights = await this.generateInsights(assessment);

    return this.assessmentRepository.save(assessment);
  }

  async submitResponse(assessmentId: string, questionId: string, value: any, userId: string) {
    const assessment = await this.findAssessmentById(assessmentId);
    const question = await this.questionRepository.findOne({ where: { id: questionId } });

    if (!question) {
      throw new NotFoundException('Question not found');
    }

    // Check if response already exists
    let response = await this.responseRepository.findOne({
      where: { assessmentId, questionId },
    });

    if (response) {
      response.value = value;
      response.userId = userId;
      response.respondedAt = new Date();
    } else {
      response = this.responseRepository.create({
        assessmentId,
        questionId,
        value,
        userId,
        respondedAt: new Date(),
      });
    }

    // Calculate score for this response based on question type
    response.score = this.calculateResponseScore(question, value);

    return this.responseRepository.save(response);
  }

  private calculateResponseScore(question: Question, value: any): number {
    // Simple scoring logic - can be enhanced
    if (question.type === 'rating' || question.type === 'scale') {
      return parseFloat(value) || 0;
    }

    if (question.type === 'yes_no') {
      return value === 'yes' ? question.weight : 0;
    }

    if (question.type === 'single_choice' || question.type === 'multiple_choice') {
      const option = question.options?.choices?.find(c => c.value === value);
      return option?.score || 0;
    }

    return 0;
  }

  private async calculateScore(assessmentId: string): Promise<number> {
    const assessment = await this.findAssessmentById(assessmentId);
    const responses = assessment.responses;

    if (!responses || responses.length === 0) {
      return 0;
    }

    const totalScore = responses.reduce((sum, response) => sum + (response.score || 0), 0);
    const maxPossibleScore = responses.length * 10; // Assuming max 10 per question

    return (totalScore / maxPossibleScore) * 100;
  }

  private async generateInsights(assessment: Assessment): Promise<any> {
    // AI-powered insights generation (simplified version)
    const score = assessment.score || 0;

    const insights = {
      strengths: [],
      weaknesses: [],
      opportunities: [],
      threats: [],
      recommendations: [],
    };

    if (score >= 80) {
      insights.strengths.push('Excellent overall performance');
      insights.recommendations.push('Continue current practices and share best practices');
    } else if (score >= 60) {
      insights.strengths.push('Good performance with room for improvement');
      insights.recommendations.push('Focus on areas scoring below 60%');
    } else {
      insights.weaknesses.push('Significant gaps identified');
      insights.recommendations.push('Immediate action required in low-scoring areas');
    }

    return insights;
  }
}
