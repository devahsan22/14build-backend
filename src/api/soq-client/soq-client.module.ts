import { Module } from '@nestjs/common';
import { SoqClientService } from './soq-client.service';
import { SoqClientController } from './soq-client.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Projects } from 'src/entities/projects.entity';
import { User } from 'src/entities/users.entity';
import { SoqJobs } from 'src/entities/soqJobs.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Projects, User, SoqJobs])],
  providers: [SoqClientService],
  controllers: [SoqClientController],
})
export class SoqClientModule {}
