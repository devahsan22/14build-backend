import { Module } from '@nestjs/common';
import { ProjectsController } from './projects.controller';
import { ProjectsService } from './projects.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Projects } from '../../entities/projects.entity';
import { DraftProject } from '../../entities/draftProjects.entity';
import { ProjectAttachments } from '../../entities/projectAttachments.entity';
import { DraftProjectAttachments } from '../../entities/draftAttachments.entity';
import { User } from '../../entities/users.entity';
import { ProjectGallery } from 'src/entities/projectGallery.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      Projects,
      DraftProject,
      ProjectAttachments,
      DraftProjectAttachments,
      User,
      ProjectGallery
    ])
  ],
  controllers: [ProjectsController],
  providers: [ProjectsService]
})
export class ProjectsModule {}
