import { Entity, Column, ManyToOne, OneToMany, JoinColumn } from 'typeorm';
import { BaseEntity } from '../../../common/entities/base.entity';
import { ProjectStatus } from '../../../common/enums';
import { Organization } from '../../organizations/entities/organization.entity';
import { User } from '../../users/entities/user.entity';
import { Assessment } from '../../assessments/entities/assessment.entity';
import { Report } from '../../reports/entities/report.entity';

@Entity('projects')
export class Project extends BaseEntity {
  @Column()
  name: string;

  @Column({ type: 'text', nullable: true })
  description: string;

  @Column({
    type: 'enum',
    enum: ProjectStatus,
    default: ProjectStatus.DRAFT,
  })
  status: ProjectStatus;

  @ManyToOne(() => Organization, (organization) => organization.projects, {
    onDelete: 'CASCADE',
  })
  organization: Organization;

  @Column({ name: 'organization_id' })
  organizationId: string;

  @ManyToOne(() => User, (user) => user.createdProjects, {
    onDelete: 'SET NULL',
  })
  @JoinColumn({ name: 'created_by_id' })
  createdBy: User;

  @Column({ name: 'created_by_id' })
  createdById: string;

  @Column({ type: 'date', name: 'start_date' })
  startDate: Date;

  @Column({ type: 'date', nullable: true, name: 'end_date' })
  endDate: Date;

  @Column({ type: 'date', nullable: true, name: 'deadline' })
  deadline: Date;

  @Column({ type: 'decimal', nullable: true, precision: 10, scale: 2 })
  budget: number;

  @Column('simple-array', nullable: true)
  objectives: string[];

  @Column('simple-json', nullable: true)
  team: {
    consultants?: string[];
    clientStakeholders?: string[];
  };

  @Column('simple-json', nullable: true)
  metadata: {
    priority?: string;
    tags?: string[];
    customFields?: Record<string, any>;
  };

  @OneToMany(() => Assessment, (assessment) => assessment.project)
  assessments: Assessment[];

  @OneToMany(() => Report, (report) => report.project)
  reports: Report[];
}
