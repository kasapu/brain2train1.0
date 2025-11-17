import { Entity, Column, OneToMany } from 'typeorm';
import { BaseEntity } from '../../../common/entities/base.entity';
import { AssessmentType } from '../../../common/enums';
import { Question } from './question.entity';
import { Assessment } from './assessment.entity';

@Entity('assessment_templates')
export class AssessmentTemplate extends BaseEntity {
  @Column()
  name: string;

  @Column({ type: 'text', nullable: true })
  description: string;

  @Column({
    type: 'enum',
    enum: AssessmentType,
  })
  type: AssessmentType;

  @Column({ default: 1 })
  version: number;

  @Column({ default: true, name: 'is_active' })
  isActive: boolean;

  @Column({ default: false, name: 'is_public' })
  isPublic: boolean;

  @Column('simple-array', nullable: true)
  categories: string[];

  @Column('simple-json', nullable: true)
  scoringCriteria: {
    maxScore?: number;
    passingScore?: number;
    weightedSections?: Record<string, number>;
    maturityLevels?: Record<string, any>;
  };

  @Column('simple-json', nullable: true)
  metadata: {
    author?: string;
    estimatedDuration?: number;
    targetAudience?: string[];
    industryFocus?: string[];
    tags?: string[];
  };

  @OneToMany(() => Question, (question) => question.template, {
    cascade: true,
  })
  questions: Question[];

  @OneToMany(() => Assessment, (assessment) => assessment.template)
  assessments: Assessment[];
}
