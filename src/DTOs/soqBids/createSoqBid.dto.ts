import { IsString, IsDate, IsNumber, IsOptional, IsArray, IsObject, IsNotEmpty } from 'class-validator';
import { CreateSupportingDocumentsDto } from './soqSupportingDocuments.dto';
import { CreateSoqBidMaterialDto } from './soqBidMaterial.dto';
import { CreateSoqBidLaborDto } from './createSoqBidLabor.dto';

export class CreateSoqBidDto {
  @IsNumber()
  totalMaterialCost: number;

  @IsNumber()
  totalLaborCost: number;

  @IsNumber()
  totalBid: number;

  @IsString()
  @IsOptional()
  tenderNotes?: string;

  @IsDate()
  startDate: Date;

  @IsDate()
  endDate: Date;

  @IsArray()
  @IsOptional()
  materials?: CreateSoqBidMaterialDto[];

  @IsArray()
  @IsOptional()
  labors?: CreateSoqBidLaborDto[];

  @IsArray()
  @IsOptional()
  documents?: CreateSupportingDocumentsDto[];

  @IsNumber()
  @IsNotEmpty()
  jobId: number;

}
