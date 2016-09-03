import { IsEmail, IsInt, IsNotEmpty, IsOptional, IsString } from 'class-validator';
import { Category } from '../../entities/category.entity';
import { Roles } from '../../entities/roles.entity';
import { BusinessType } from '../../entities/businessType.entity';
import { Projects } from '../../entities/projects.entity';

export class InvitedUserDTO {
  @IsNotEmpty()
  @IsEmail()
  email: string;

  @IsOptional()
  role: Roles;

  @IsNotEmpty()
  category: Category;

  @IsOptional()
  project: Projects;

  @IsOptional()
  businessType: BusinessType; // Add this field for the business type relationship
}
