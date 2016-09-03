import { IsArray, IsNotEmpty, IsString } from 'class-validator';

export class BulkEmailDto {
  @IsString()
  @IsNotEmpty() // Ensure each element in the array is not empty
  subject: string;

  @IsString()
  @IsNotEmpty()
  message: string;

  @IsArray()
  selectedUsers?: string[];
}
