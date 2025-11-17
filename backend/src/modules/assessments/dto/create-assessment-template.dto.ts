import { IsString, IsNotEmpty, IsEnum, IsOptional, IsBoolean, IsArray, IsObject, IsNumber } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { AssessmentType } from '../../../common/enums';

export class CreateAssessmentTemplateDto {
  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  name: string;

  @ApiProperty({ required: false })
  @IsString()
  @IsOptional()
  description?: string;

  @ApiProperty({ enum: AssessmentType })
  @IsEnum(AssessmentType)
  type: AssessmentType;

  @ApiProperty({ required: false })
  @IsNumber()
  @IsOptional()
  version?: number;

  @ApiProperty({ required: false })
  @IsBoolean()
  @IsOptional()
  isActive?: boolean;

  @ApiProperty({ required: false })
  @IsBoolean()
  @IsOptional()
  isPublic?: boolean;

  @ApiProperty({ required: false })
  @IsArray()
  @IsOptional()
  categories?: string[];

  @ApiProperty({ required: false })
  @IsObject()
  @IsOptional()
  scoringCriteria?: any;

  @ApiProperty({ required: false })
  @IsObject()
  @IsOptional()
  metadata?: any;
}
