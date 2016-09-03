import { TypeOrmModule } from '@nestjs/typeorm';
import { Module } from '@nestjs/common';
import { OnsiteManagementService } from './onsite-management.service';
import { OnsiteManagementController } from './onsite-management.controller';
import { User } from 'src/entities/users.entity';
import { DailyLogs } from 'src/entities/dailyLogs.entity';
import { Projects } from 'src/entities/projects.entity';

@Module({
  imports:[
    TypeOrmModule.forFeature([User, DailyLogs, Projects])
  ],
  providers: [OnsiteManagementService],
  controllers: [OnsiteManagementController]
})
export class OnsiteManagementModule {}
