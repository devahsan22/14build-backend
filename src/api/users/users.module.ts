import { Module } from '@nestjs/common';
import { UsersController } from './users.controller';
import { UsersService } from './users.service';
import { User } from '../../entities/users.entity';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UserProfile } from '../../entities/userProfile.entity';
import { UserGallery } from '../../entities/userGallery.entity';
import { Projects } from '../../entities/projects.entity';
import { Roles } from '../../entities/roles.entity';
import { Category } from '../../entities/category.entity';
import { EmailService } from '../email/email.service';
import { InvitedUsers } from '../../entities/invitedUsers.entity';
import { PaginationService } from '../../core/pagination/pagination.service';
import { BusinessType } from '../../entities/businessType.entity';
import { UserNetwork } from '../../entities/userNetwork.entity';
import { KYC } from 'src/entities/kyc.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      User,
      UserProfile,
      UserGallery,
      Projects,
      Roles,
      Category,
      InvitedUsers, 
      BusinessType,
      UserNetwork,
      KYC
    ]), // Register the User entity here
  ],
  controllers: [UsersController],
  providers: [UsersService, EmailService, PaginationService],
})
export class UsersModule {}
