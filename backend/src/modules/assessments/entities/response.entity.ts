import { Entity, Column, ManyToOne, JoinColumn } from 'typeorm';
import { BaseEntity } from '../../../common/entities/base.entity';
import { Assessment } from './assessment.entity';
import { Question } from './question.entity';
import { User } from '../../users/entities/user.entity';

@Entity('responses')
export class Response extends BaseEntity {
  @ManyToOne(() => Assessment, (assessment) => assessment.responses, {
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'assessment_id' })
  assessment: Assessment;

  @Column({ name: 'assessment_id' })
  assessmentId: string;

  @ManyToOne(() => Question, (question) => question.responses, {
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'question_id' })
  question: Question;

  @Column({ name: 'question_id' })
  questionId: string;

  @ManyToOne(() => User, { nullable: true, onDelete: 'SET NULL' })
  @JoinColumn({ name: 'user_id' })
  user: User;

  @Column({ nullable: true, name: 'user_id' })
  userId: string;

  @Column({ type: 'text', nullable: true })
  value: string;

  @Column('simple-json', nullable: true, name: 'structured_value' })
  structuredValue: {
    selectedOptions?: string[];
    numericValue?: number;
    fileUrls?: string[];
    matrixResponses?: Record<string, any>;
  };

  @Column({ type: 'decimal', nullable: true, precision: 5, scale: 2 })
  score: number;

  @Column({ type: 'text', nullable: true })
  notes: string;

  @Column({ type: 'timestamp', nullable: true, name: 'responded_at' })
  respondedAt: Date;
}
