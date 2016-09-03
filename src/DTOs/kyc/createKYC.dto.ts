import { IsEnum, IsOptional, IsString, IsDateString, IsNumber } from 'class-validator';
import { BusinessType, KYCIdType, KYCType } from 'src/constants/enums/kyc.enum';

export class CreateKYCDto {

  @IsOptional()
  @IsEnum(KYCType)
  kycType?: KYCType;

  @IsOptional()
  @IsString()
  fullName?: string;

  @IsOptional()
  @IsDateString()
  dateOfBirth?: string;

  @IsOptional()
  @IsString()
  residentialAddress?: string;

  @IsOptional()
  @IsEnum(KYCIdType)
  idType?: KYCIdType;

  @IsOptional()
  @IsString()
  idDoc?: string;

  @IsOptional()
  @IsString()
  idNumber?: string;

  @IsOptional()
  @IsString()
  companyName?: string;

  @IsOptional()
  @IsString()
  NZBN?: string;

  @IsOptional()
  @IsString()
  directorFullName?: string;

  @IsOptional()
  @IsEnum(BusinessType)
  businessType?: BusinessType;
}
