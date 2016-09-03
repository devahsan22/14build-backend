import { Controller, Get, Param, Req, Body, Post, UseGuards } from '@nestjs/common';
import { ProjectsService } from './projects.service';
import { ClerkAuthGuard } from '../../guards/clerk-auth.guard';
import { CreateProjectDTO } from '../../DTOs/projects/createProject.dto';
import { DraftProject } from 'src/entities/draftProjects.entity';
import { Projects } from 'src/entities/projects.entity';
import { ProjectAttachments } from 'src/entities/projectAttachments.entity';
import { CreateProjectAttachmentDTO } from 'src/DTOs/projects/createProjectAttachment.dto';
import { ProjectGallery } from 'src/entities/projectGallery.entity';
import { UpdateProjectAttachmentDTO } from 'src/DTOs/projects/updateProjectGallery.dto';

@Controller('projects')
export class ProjectsController {
    constructor(
        private readonly projectsService: ProjectsService,
    ) {}

    @Post('createProject')
    @UseGuards(ClerkAuthGuard)
    async createProject(@Body() createProjectDto: CreateProjectDTO, @Req() req: any): Promise<Projects> {
        const user = req.user;
        return this.projectsService.createProject(user, createProjectDto);
    }

    @Post('draftProject')
    @UseGuards(ClerkAuthGuard)
    async draftProject(@Body() createProjectDto: CreateProjectDTO, @Req() req: any): Promise<DraftProject> {
        const user = req.user;
        return this.projectsService.draftProject(user, createProjectDto);
    }

    @Get('getMyProjects')
    @UseGuards(ClerkAuthGuard)
    async getMyProjects(@Req() req: any): Promise<Projects[]> {
        return this.projectsService.getMyProjects(req);
    }

    @Get('projectDetails/:projectId')
    async getProjectDetails(
      @Param('projectId') projectId: number,
    ): Promise<Projects> {
      return this.projectsService.getProjectDetails(projectId);
    }

    @Post('uploadProjectDocument')
    @UseGuards(ClerkAuthGuard)
    async uploadProjectDocument(
      @Body() createProjectAttachmentDTO: CreateProjectAttachmentDTO,
    ): Promise<ProjectAttachments> {
      return this.projectsService.uploadProjectDocument(createProjectAttachmentDTO);
    }

    @Post('uploadProjectGallery')
    @UseGuards(ClerkAuthGuard)
    async uploadProjectGallery(
      @Body() createProjectGalleryDTO: CreateProjectAttachmentDTO,
    ): Promise<ProjectGallery> {
      return this.projectsService.uploadProjectGallery(createProjectGalleryDTO);
    }

    @Post('updateProjectGallery/:galleryId')
    @UseGuards(ClerkAuthGuard)
    async updateProjectGallery(
      @Param('galleryId') galleryId: number,
      @Body() updateProjectGalleryDTO: UpdateProjectAttachmentDTO,
    ): Promise<ProjectGallery> {
      return this.projectsService.updateProjectGallery(updateProjectGalleryDTO, galleryId);
    }


}
