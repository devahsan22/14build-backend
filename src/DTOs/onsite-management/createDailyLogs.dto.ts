import { IsNotEmpty, IsDateString, IsString, IsInt } from 'class-validator';

export class CreateDailyLogDto {
  @IsNotEmpty()
  @IsDateString()
  logDate: string;

  @IsNotEmpty()
  @IsString()
  logDescription: string;

  @IsNotEmpty()
  @IsString()
  weatherCondition: string;

  @IsNotEmpty()
  @IsString()
  temperature: string;

  @IsNotEmpty()
  @IsInt()
  crewSize: number;

  @IsNotEmpty()
  @IsInt()
  projectId: number;
}
