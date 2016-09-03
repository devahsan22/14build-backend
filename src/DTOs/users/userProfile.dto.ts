import { IsArray, IsEmail, IsInt, IsOptional, IsString } from 'class-validator';
// import { BusinessType } from 'src/entities/businessType.entity';

export class UserProfileDto {
  @IsOptional()
  @IsString()
  profile: string;

  @IsOptional()
  @IsString()
  name: string;

  @IsEmail()
  email: string;

  @IsOptional()
  @IsString()
  businessType: string;

  @IsOptional()
  @IsString()
  location: string;

  @IsOptional()
  @IsString()
  description: string;

  @IsOptional()
  @IsInt()
  year: number;

  @IsOptional()
  @IsInt()
  employeeCount: number;

  @IsOptional()
  @IsString()
  specialities: string;

  @IsOptional()
  @IsArray()
  userGallery: string[]; 
}
