import { Entity, Column, ManyToOne, OneToMany, JoinColumn } from 'typeorm';
import { BaseEntity } from '../../../common/entities/base.entity';
import { AssessmentStatus } from '../../../common/enums';
import { Project } from '../../projects/entities/project.entity';
import { AssessmentTemplate } from './assessment-template.entity';
import { Response } from './response.entity';
import { User } from '../../users/entities/user.entity';

@Entity('assessments')
export class Assessment extends BaseEntity {
  @ManyToOne(() => Project, (project) => project.assessments, {
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'project_id' })
  project: Project;

  @Column({ name: 'project_id' })
  projectId: string;

  @ManyToOne(() => AssessmentTemplate, (template) => template.assessments, {
    onDelete: 'RESTRICT',
  })
  @JoinColumn({ name: 'template_id' })
  template: AssessmentTemplate;

  @Column({ name: 'template_id' })
  templateId: string;

  @Column()
  name: string;

  @Column({
    type: 'enum',
    enum: AssessmentStatus,
    default: AssessmentStatus.NOT_STARTED,
  })
  status: AssessmentStatus;

  @ManyToOne(() => User, { nullable: true, onDelete: 'SET NULL' })
  @JoinColumn({ name: 'assigned_to_id' })
  assignedTo: User;

  @Column({ nullable: true, name: 'assigned_to_id' })
  assignedToId: string;

  @Column({ type: 'timestamp', nullable: true, name: 'started_at' })
  startedAt: Date;

  @Column({ type: 'timestamp', nullable: true, name: 'completed_at' })
  completedAt: Date;

  @Column({ type: 'timestamp', nullable: true, name: 'due_date' })
  dueDate: Date;

  @Column({ type: 'decimal', nullable: true, precision: 5, scale: 2 })
  score: number;

  @Column({ type: 'int', nullable: true, name: 'maturity_level' })
  maturityLevel: number;

  @Column('simple-json', nullable: true, name: 'score_breakdown' })
  scoreBreakdown: {
    categoryScores?: Record<string, number>;
    sectionScores?: Record<string, number>;
    totalPossible?: number;
  };

  @Column('simple-json', nullable: true)
  insights: {
    strengths?: string[];
    weaknesses?: string[];
    opportunities?: string[];
    threats?: string[];
    recommendations?: string[];
  };

  @OneToMany(() => Response, (response) => response.assessment, {
    cascade: true,
  })
  responses: Response[];
}
