import { IsString, IsOptional, IsEnum, IsNumber, IsArray, ValidateNested } from 'class-validator';
import { Type } from 'class-transformer';
import { JobStatus } from 'src/constants/enums/soq.enum';

export class UpdateAttachmentDto {
  @IsOptional()
  @IsNumber()
  id?: number;

  @IsString()
  attachment: string;
}

export class UpdateMaterialDto {
  @IsOptional()
  @IsNumber()
  id?: number;

  @IsString()
  unit: string;

  @IsNumber()
  quantity: number;

  @IsString()
  description?: string;

  @IsNumber()
  unitRate: number;

  @IsNumber()
  totalCost: number;

  @IsString()
  productLink: string;

  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => UpdateAttachmentDto)
  attachments: UpdateAttachmentDto[];
}

export class UpdateLaborNoteDto {
  @IsOptional()
  @IsNumber()
  id?: number;

  @IsString()
  note: string;
}

export class UpdateLaborDto {
  @IsOptional()
  @IsNumber()
  id?: number;

  @IsString()
  description: string;

  @IsNumber()
  estimatedStaff: number;

  @IsNumber()
  estimatedHours: number;

  @IsNumber()
  hourlyRate: number;

  @IsNumber()
  totalCost: number;

  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => UpdateLaborNoteDto)
  notes: UpdateLaborNoteDto[];
}

export class UpdateJobDto {

  @IsString()
  @IsOptional()
  name?: string;

  @IsString()
  @IsOptional()
  description?: string;

  @IsEnum(JobStatus)
  @IsOptional()
  privacy?: JobStatus;

  @IsNumber()
  @IsOptional()
  grandTotal?: number;

  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => UpdateMaterialDto)
  materials?: UpdateMaterialDto[];

  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => UpdateLaborDto)
  labor?: UpdateLaborDto[];
}
