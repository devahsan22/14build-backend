import { Module } from '@nestjs/common';
import { NetworkingController } from './networking.controller';
import { NetworkingService } from './networking.service';
import { User } from '../../entities/users.entity';
import { UserNetwork } from '../../entities/userNetwork.entity';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Category } from '../../entities/category.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([User, UserNetwork, Category]), // Register entities here
  ],
  controllers: [NetworkingController],
  providers: [NetworkingService]
})
export class NetworkingModule {}
