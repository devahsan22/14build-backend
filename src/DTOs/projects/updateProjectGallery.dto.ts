import {
    IsString,
    IsNotEmpty,
  } from 'class-validator';
  
  export class UpdateProjectAttachmentDTO {  
    @IsNotEmpty()
    @IsString()
    attachment: string; 
  }
  