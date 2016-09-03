import {
    IsString,
    IsNotEmpty,
    IsNumber,
  } from 'class-validator';
  
  export class CreateProjectAttachmentDTO {  
    @IsNotEmpty()
    @IsString()
    attachment: string; 

    @IsNotEmpty()
    @IsNumber()
    projectId: number;
  }
  