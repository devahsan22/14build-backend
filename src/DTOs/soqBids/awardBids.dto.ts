import { IsNotEmpty, IsNumber } from 'class-validator';

export class AwardBidDto {
  @IsNumber()
  @IsNotEmpty()
  bidId: number;

  @IsNumber()
  @IsNotEmpty()
  awardedToId: number;
}
