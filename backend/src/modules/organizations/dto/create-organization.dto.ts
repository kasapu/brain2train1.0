import { IsString, IsNotEmpty, IsOptional, IsNumber, IsObject } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateOrganizationDto {
  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  name: string;

  @ApiProperty({ required: false })
  @IsString()
  @IsOptional()
  industry?: string;

  @ApiProperty({ required: false })
  @IsString()
  @IsOptional()
  size?: string;

  @ApiProperty({ required: false })
  @IsString()
  @IsOptional()
  website?: string;

  @ApiProperty({ required: false })
  @IsString()
  @IsOptional()
  description?: string;

  @ApiProperty({ required: false })
  @IsNumber()
  @IsOptional()
  employeeCount?: number;

  @ApiProperty({ required: false })
  @IsNumber()
  @IsOptional()
  annualRevenue?: number;

  @ApiProperty({ required: false })
  @IsObject()
  @IsOptional()
  address?: any;

  @ApiProperty({ required: false })
  @IsObject()
  @IsOptional()
  contact?: any;
}
