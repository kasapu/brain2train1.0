import { IsString, IsNotEmpty, IsEnum, IsOptional, IsDateString, IsNumber, IsArray, IsObject } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { ProjectStatus } from '../../../common/enums';

export class CreateProjectDto {
  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  name: string;

  @ApiProperty({ required: false })
  @IsString()
  @IsOptional()
  description?: string;

  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  organizationId: string;

  @ApiProperty({ enum: ProjectStatus, default: ProjectStatus.DRAFT })
  @IsEnum(ProjectStatus)
  @IsOptional()
  status?: ProjectStatus;

  @ApiProperty()
  @IsDateString()
  @IsNotEmpty()
  startDate: Date;

  @ApiProperty({ required: false })
  @IsDateString()
  @IsOptional()
  endDate?: Date;

  @ApiProperty({ required: false })
  @IsDateString()
  @IsOptional()
  deadline?: Date;

  @ApiProperty({ required: false })
  @IsNumber()
  @IsOptional()
  budget?: number;

  @ApiProperty({ required: false })
  @IsArray()
  @IsOptional()
  objectives?: string[];

  @ApiProperty({ required: false })
  @IsObject()
  @IsOptional()
  team?: any;

  @ApiProperty({ required: false })
  @IsObject()
  @IsOptional()
  metadata?: any;
}
