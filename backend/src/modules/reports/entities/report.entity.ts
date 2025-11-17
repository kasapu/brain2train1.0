import { Entity, Column, ManyToOne, JoinColumn } from 'typeorm';
import { BaseEntity } from '../../../common/entities/base.entity';
import { ReportStatus, ReportType } from '../../../common/enums';
import { Project } from '../../projects/entities/project.entity';
import { User } from '../../users/entities/user.entity';

@Entity('reports')
export class Report extends BaseEntity {
  @Column()
  title: string;

  @Column({
    type: 'enum',
    enum: ReportType,
    default: ReportType.DETAILED_ANALYSIS,
  })
  type: ReportType;

  @Column({
    type: 'enum',
    enum: ReportStatus,
    default: ReportStatus.GENERATING,
  })
  status: ReportStatus;

  @ManyToOne(() => Project, (project) => project.reports, {
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'project_id' })
  project: Project;

  @Column({ name: 'project_id' })
  projectId: string;

  @ManyToOne(() => User, { nullable: true, onDelete: 'SET NULL' })
  @JoinColumn({ name: 'generated_by_id' })
  generatedBy: User;

  @Column({ nullable: true, name: 'generated_by_id' })
  generatedById: string;

  @Column({ type: 'timestamp', nullable: true, name: 'generated_at' })
  generatedAt: Date;

  @Column({ nullable: true, name: 'file_url' })
  fileUrl: string;

  @Column({ nullable: true, name: 'file_size' })
  fileSize: number;

  @Column('simple-json', nullable: true)
  content: {
    executiveSummary?: string;
    findings?: any[];
    recommendations?: any[];
    charts?: any[];
    appendices?: any[];
  };

  @Column('simple-json', nullable: true, name: 'chart_data' })
  chartData: {
    scores?: any;
    comparisons?: any;
    trends?: any;
  };

  @Column('simple-json', nullable: true)
  metadata: {
    assessmentIds?: string[];
    dateRange?: { start: Date; end: Date };
    includeCharts?: boolean;
    includeRawData?: boolean;
    customSections?: string[];
  };
}
