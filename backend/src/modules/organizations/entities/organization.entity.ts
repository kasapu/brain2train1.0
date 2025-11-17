import { Entity, Column, OneToMany } from 'typeorm';
import { BaseEntity } from '../../../common/entities/base.entity';
import { User } from '../../users/entities/user.entity';
import { Project } from '../../projects/entities/project.entity';

@Entity('organizations')
export class Organization extends BaseEntity {
  @Column({ unique: true })
  name: string;

  @Column({ nullable: true })
  industry: string;

  @Column({ nullable: true })
  size: string;

  @Column({ nullable: true })
  website: string;

  @Column({ nullable: true })
  logo: string;

  @Column({ type: 'text', nullable: true })
  description: string;

  @Column('simple-json', nullable: true)
  address: {
    street?: string;
    city?: string;
    state?: string;
    country?: string;
    zipCode?: string;
  };

  @Column('simple-json', nullable: true)
  contact: {
    primaryEmail?: string;
    primaryPhone?: string;
    secondaryEmail?: string;
    secondaryPhone?: string;
  };

  @Column({ default: true, name: 'is_active' })
  isActive: boolean;

  @Column({ type: 'int', default: 0, name: 'employee_count' })
  employeeCount: number;

  @Column({ type: 'decimal', nullable: true, name: 'annual_revenue' })
  annualRevenue: number;

  @Column('simple-json', nullable: true)
  metadata: {
    foundedYear?: number;
    stockSymbol?: string;
    parentCompany?: string;
    subsidiaries?: string[];
    tags?: string[];
  };

  @OneToMany(() => User, (user) => user.organization)
  users: User[];

  @OneToMany(() => Project, (project) => project.organization)
  projects: Project[];
}
