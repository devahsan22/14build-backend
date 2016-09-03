import { IsString, IsNotEmpty, IsOptional } from 'class-validator';

export class CreateJobDto {

  @IsString()
  @IsNotEmpty()
  name: string;

  @IsString()
  @IsOptional()
  description?: string;

  @IsNotEmpty()
  projectId: number;
}
