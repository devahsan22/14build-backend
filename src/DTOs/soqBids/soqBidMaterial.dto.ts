import { IsNumber, IsString, IsOptional, IsArray } from 'class-validator';
import { CreateBidMaterialAttachmentDto } from './createBidMaterialAttachment.dto';

export class CreateSoqBidMaterialDto {
  @IsNumber()
  @IsOptional()
  bidderQuantity?: number;

  @IsNumber()
  unitRate: number;

  @IsNumber()
  totalCost: number;

  @IsString()
  productLink: string;

  @IsArray()
  @IsOptional()
  attachments?: CreateBidMaterialAttachmentDto[];

  @IsNumber()
  jobMaterialId: number;
}
