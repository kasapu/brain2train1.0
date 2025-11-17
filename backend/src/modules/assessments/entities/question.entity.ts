import { Entity, Column, ManyToOne, OneToMany, JoinColumn } from 'typeorm';
import { BaseEntity } from '../../../common/entities/base.entity';
import { QuestionType } from '../../../common/enums';
import { AssessmentTemplate } from './assessment-template.entity';
import { Response } from './response.entity';

@Entity('questions')
export class Question extends BaseEntity {
  @ManyToOne(() => AssessmentTemplate, (template) => template.questions, {
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'template_id' })
  template: AssessmentTemplate;

  @Column({ name: 'template_id' })
  templateId: string;

  @Column()
  text: string;

  @Column({ type: 'text', nullable: true })
  description: string;

  @Column({
    type: 'enum',
    enum: QuestionType,
  })
  type: QuestionType;

  @Column({ default: 1 })
  order: number;

  @Column({ nullable: true })
  section: string;

  @Column({ nullable: true })
  category: string;

  @Column({ default: false, name: 'is_required' })
  isRequired: boolean;

  @Column('simple-json', nullable: true)
  options: {
    choices?: Array<{ value: string; label: string; score?: number }>;
    min?: number;
    max?: number;
    step?: number;
    allowMultiple?: boolean;
    maxSelections?: number;
  };

  @Column('simple-json', nullable: true)
  validation: {
    minLength?: number;
    maxLength?: number;
    pattern?: string;
    minValue?: number;
    maxValue?: number;
  };

  @Column({ type: 'int', default: 0 })
  weight: number;

  @Column('simple-json', nullable: true)
  metadata: {
    helpText?: string;
    placeholder?: string;
    conditionalLogic?: any;
    benchmarkData?: any;
  };

  @OneToMany(() => Response, (response) => response.question)
  responses: Response[];
}
