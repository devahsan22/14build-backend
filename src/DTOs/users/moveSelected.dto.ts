import { IsArray, IsNotEmpty, IsString } from 'class-validator';

export class MoveSelectedDto {
  @IsArray()
  selectedUsers?: number[];

  @IsString()
  @IsNotEmpty()
  category: number;
}
