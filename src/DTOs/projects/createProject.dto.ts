import {
    IsString,
    IsOptional,
    IsEnum,
    IsBoolean,
    IsNumber,
    IsEmail,
    IsDate,
    IsArray,
  } from 'class-validator';
  import {
    ProjectNature,
    ProjectStatus,
    ProjectType,
  } from '../../constants/enums/projects.enum';
  
  export class CreateProjectDTO {
    @IsOptional()
    @IsString()
    name?: string;
  
    @IsOptional()
    @IsString()
    description?: string;
  
    @IsString()
    projectImage: string;
  
    @IsOptional()
    @IsArray()
    @IsString({ each: true })
    attachments?: string[]; // Array of attachment URLs or file paths
  
    @IsString()
    location: string;
  
    @IsOptional()
    @IsBoolean()
    publicProject?: boolean;
  
    @IsEnum(ProjectType)
    projectType: ProjectType;
  
    @IsEnum(ProjectNature)
    projectNature: ProjectNature;
  
    @IsDate()
    startDate: Date;
  
    @IsEnum(ProjectStatus)
    projectStatus: ProjectStatus;
  
    @IsOptional()
    @IsString()
    projectManager?: string;
  
    @IsOptional()
    @IsNumber()
    landArea?: number;
  
    @IsOptional()
    @IsNumber()
    totalBuildingArea?: number;
  
    @IsOptional()
    @IsNumber()
    numberOfUnits?: number;
  
    @IsOptional()
    @IsBoolean()
    showUnitInformation?: boolean;
  
    @IsOptional()
    @IsNumber()
    totalFloorArea?: number;
  
    @IsOptional()
    @IsNumber()
    numberOfFloors?: number;
  
    @IsOptional()
    @IsNumber()
    numberOfRooms?: number;
  
    @IsOptional()
    @IsNumber()
    numberOfBathrooms?: number;
  
    @IsOptional()
    @IsNumber()
    floor1Area?: number;
  
    @IsOptional()
    @IsString()
    contactName?: string;
  
    @IsOptional()
    @IsEmail()
    contactEmail?: string;
  
    @IsOptional()
    @IsString()
    contactPhone?: string;
  }
  