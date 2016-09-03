import { Module } from '@nestjs/common';
import { TendersController } from './tenders.controller';
import { TendersService } from './tenders.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Tender } from 'src/entities/tenders.entity';
import { Projects } from 'src/entities/projects.entity';
import { User } from 'src/entities/users.entity';
import { SoqJobs } from 'src/entities/soqJobs.entity';

@Module({
  imports:[TypeOrmModule.forFeature([Tender, Projects, User, SoqJobs])],
  controllers: [TendersController],
  providers: [TendersService]
})
export class TendersModule {}
