import { IsString } from 'class-validator';

export class CreateSupportingDocumentsDto {
  @IsString()
  document: string;
}
