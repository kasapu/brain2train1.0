import { DataSource } from 'typeorm';
import * as bcrypt from 'bcrypt';
import { User } from '../../modules/users/entities/user.entity';
import { Organization } from '../../modules/organizations/entities/organization.entity';
import { Project } from '../../modules/projects/entities/project.entity';
import { AssessmentTemplate } from '../../modules/assessments/entities/assessment-template.entity';
import { Question } from '../../modules/assessments/entities/question.entity';
import { UserRole, ProjectStatus, AssessmentType, QuestionType } from '../../common/enums';

const AppDataSource = new DataSource({
  type: 'postgres',
  host: process.env.DATABASE_HOST || 'localhost',
  port: parseInt(process.env.DATABASE_PORT) || 5432,
  username: process.env.DATABASE_USER || 'consulting_admin',
  password: process.env.DATABASE_PASSWORD || 'consulting_secure_pass_2024',
  database: process.env.DATABASE_NAME || 'consulting_platform',
  entities: [__dirname + '/../../**/*.entity{.ts,.js}'],
  synchronize: true,
});

async function seed() {
  try {
    await AppDataSource.initialize();
    console.log('Database connected successfully');

    const queryRunner = AppDataSource.createQueryRunner();
    await queryRunner.connect();

    // Clear existing data
    console.log('Clearing existing data...');
    await queryRunner.query('TRUNCATE TABLE users, organizations, projects, assessment_templates, questions CASCADE');

    // Create Organizations
    console.log('Creating organizations...');
    const organizations = [
      {
        name: 'Acme Corporation',
        industry: 'Technology',
        website: 'https://acme.com',
        employeeCount: 500,
        description: 'Leading technology solutions provider',
      },
      {
        name: 'Global Industries Inc',
        industry: 'Manufacturing',
        website: 'https://globalindustries.com',
        employeeCount: 1000,
        description: 'International manufacturing company',
      },
    ];

    const orgRepository = AppDataSource.getRepository(Organization);
    const createdOrgs = await orgRepository.save(organizations);

    // Create Users
    console.log('Creating users...');
    const hashedPassword = await bcrypt.hash('password123', 10);
    const users = [
      {
        email: 'admin@consulting.com',
        password: hashedPassword,
        firstName: 'Admin',
        lastName: 'User',
        role: UserRole.SUPER_ADMIN,
        isActive: true,
        isVerified: true,
      },
      {
        email: 'consultant@consulting.com',
        password: hashedPassword,
        firstName: 'John',
        lastName: 'Consultant',
        role: UserRole.CONSULTANT,
        isActive: true,
        isVerified: true,
      },
      {
        email: 'client@acme.com',
        password: hashedPassword,
        firstName: 'Jane',
        lastName: 'Client',
        role: UserRole.CLIENT_ADMIN,
        organizationId: createdOrgs[0].id,
        isActive: true,
        isVerified: true,
      },
    ];

    const userRepository = AppDataSource.getRepository(User);
    const createdUsers = await userRepository.save(users);

    // Create Projects
    console.log('Creating projects...');
    const projects = [
      {
        name: 'Digital Transformation Assessment',
        description: 'Comprehensive digital transformation evaluation',
        organizationId: createdOrgs[0].id,
        createdById: createdUsers[1].id,
        status: ProjectStatus.ACTIVE,
        startDate: new Date(),
        objectives: ['Assess current technology stack', 'Identify digital gaps', 'Recommend improvements'],
      },
      {
        name: 'Operational Excellence Review',
        description: 'Operational efficiency assessment and optimization',
        organizationId: createdOrgs[1].id,
        createdById: createdUsers[1].id,
        status: ProjectStatus.IN_PROGRESS,
        startDate: new Date(),
        objectives: ['Review operational processes', 'Identify bottlenecks', 'Propose solutions'],
      },
    ];

    const projectRepository = AppDataSource.getRepository(Project);
    await projectRepository.save(projects);

    // Create Assessment Templates
    console.log('Creating assessment templates...');
    const templates = [
      {
        name: 'Financial Health Assessment',
        description: 'Comprehensive financial performance evaluation',
        type: AssessmentType.FINANCIAL,
        isActive: true,
        isPublic: true,
        categories: ['Revenue', 'Profitability', 'Cash Flow', 'Financial Ratios'],
        scoringCriteria: {
          maxScore: 100,
          passingScore: 60,
        },
      },
      {
        name: 'Technology Maturity Model',
        description: 'IT infrastructure and digital capabilities assessment',
        type: AssessmentType.TECHNOLOGY,
        isActive: true,
        isPublic: true,
        categories: ['Infrastructure', 'Security', 'Innovation', 'Data Management'],
        scoringCriteria: {
          maxScore: 100,
          passingScore: 60,
        },
      },
    ];

    const templateRepository = AppDataSource.getRepository(AssessmentTemplate);
    const createdTemplates = await templateRepository.save(templates);

    // Create Questions for Templates
    console.log('Creating questions...');
    const questions = [
      // Financial Assessment Questions
      {
        templateId: createdTemplates[0].id,
        text: 'What is your year-over-year revenue growth?',
        type: QuestionType.SINGLE_CHOICE,
        section: 'Revenue',
        order: 1,
        isRequired: true,
        options: {
          choices: [
            { value: 'negative', label: 'Negative growth', score: 2 },
            { value: '0-5', label: '0-5%', score: 4 },
            { value: '5-10', label: '5-10%', score: 7 },
            { value: '10+', label: 'More than 10%', score: 10 },
          ],
        },
        weight: 10,
      },
      {
        templateId: createdTemplates[0].id,
        text: 'How would you rate your cash flow management?',
        type: QuestionType.RATING,
        section: 'Cash Flow',
        order: 2,
        isRequired: true,
        options: {
          min: 1,
          max: 10,
        },
        weight: 10,
      },
      // Technology Assessment Questions
      {
        templateId: createdTemplates[1].id,
        text: 'Do you have a documented IT security policy?',
        type: QuestionType.YES_NO,
        section: 'Security',
        order: 1,
        isRequired: true,
        weight: 10,
      },
      {
        templateId: createdTemplates[1].id,
        text: 'How modern is your technology infrastructure?',
        type: QuestionType.SCALE,
        section: 'Infrastructure',
        order: 2,
        isRequired: true,
        options: {
          min: 1,
          max: 5,
        },
        weight: 10,
      },
    ];

    const questionRepository = AppDataSource.getRepository(Question);
    await questionRepository.save(questions);

    console.log('✅ Seed data created successfully!');
    console.log('\nTest Credentials:');
    console.log('Admin: admin@consulting.com / password123');
    console.log('Consultant: consultant@consulting.com / password123');
    console.log('Client: client@acme.com / password123');

    await queryRunner.release();
    await AppDataSource.destroy();
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
}

seed();
