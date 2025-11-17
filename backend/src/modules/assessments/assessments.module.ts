import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AssessmentsService } from './assessments.service';
import { AssessmentsController } from './assessments.controller';
import { Assessment } from './entities/assessment.entity';
import { AssessmentTemplate } from './entities/assessment-template.entity';
import { Question } from './entities/question.entity';
import { Response } from './entities/response.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Assessment, AssessmentTemplate, Question, Response])],
  controllers: [AssessmentsController],
  providers: [AssessmentsService],
  exports: [AssessmentsService],
})
export class AssessmentsModule {}
