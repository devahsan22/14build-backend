import { IsInt, IsNotEmpty, IsString } from 'class-validator';
import { Category } from '../../entities/category.entity';

export class AddToNetworkDto {
  @IsInt()
  @IsNotEmpty()
  receiverId: number;

  @IsString()
  @IsNotEmpty()
  name: string;

  @IsInt()
  @IsNotEmpty()
  category: Category;
}
