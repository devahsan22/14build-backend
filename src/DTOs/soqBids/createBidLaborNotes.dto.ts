import { IsString, IsDate } from 'class-validator';

export class CreateBidLaborNotesDto {
  @IsString()
  note: string;
}
