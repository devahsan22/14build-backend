import { IsString, IsNotEmpty, IsEnum, IsOptional, IsDateString, IsArray } from 'class-validator';
import { Privacy } from 'src/constants/enums/soq.enum';


export class CreateTenderDto {
  @IsString()
  @IsNotEmpty()
  name: string;

  @IsString()
  @IsNotEmpty()
  description: string;

  @IsDateString()
  @IsNotEmpty()
  startDate: Date;

  @IsDateString()
  @IsNotEmpty()
  endDate: Date;

  @IsEnum(Privacy)
  @IsOptional()
  privacy?: Privacy;

  @IsNotEmpty()
  projectId: number;

  @IsArray()
  @IsOptional()
  jobIds?: number[]; // IDs of associated jobs
}
