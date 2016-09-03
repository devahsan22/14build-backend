import { IsNumber, IsString, IsDecimal, IsArray } from 'class-validator';
import { CreateBidLaborNotesDto } from './createBidLaborNotes.dto';

export class CreateSoqBidLaborDto {
  @IsNumber()
  bidderStaff: number;

  @IsNumber()
  bidderHours: number;

  @IsDecimal()
  hourlyRate: number;

  @IsNumber()
  totalCost: number;

  @IsArray()
  notes?: CreateBidLaborNotesDto[];

  @IsNumber()
  jobLabourId: number;
}
