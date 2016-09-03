import { IsString, IsNotEmpty } from 'class-validator';

export class BusinessTypeDto {
  @IsNotEmpty()
  @IsString()
  businessName: string;
}
