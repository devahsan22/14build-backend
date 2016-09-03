import {
  Injectable,
  BadRequestException,
  InternalServerErrorException,
  ConflictException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Projects } from '../../entities/projects.entity';
import { DataSource, ILike, Repository } from 'typeorm';
import { ProjectAttachments } from '../../entities/projectAttachments.entity';
import { User } from '../../entities/users.entity';
import { CreateProjectDTO } from '../../DTOs/projects/createProject.dto';
import { MESSAGES } from '../../constants/errors/errors.constants';
import { DraftProject } from '../../entities/draftProjects.entity';
import { DraftProjectAttachments } from 'src/entities/draftAttachments.entity';
import { CreateProjectAttachmentDTO } from 'src/DTOs/projects/createProjectAttachment.dto';
import { ProjectGallery } from 'src/entities/projectGallery.entity';
import { UpdateProjectAttachmentDTO } from 'src/DTOs/projects/updateProjectGallery.dto';

@Injectable()
export class ProjectsService {
  constructor(
    @InjectRepository(Projects)
    private readonly projectRepository: Repository<Projects>,
    @InjectRepository(ProjectAttachments)
    private readonly attachmentRepository: Repository<ProjectAttachments>,
    @InjectRepository(ProjectGallery)
    private readonly galleryRepository: Repository<ProjectGallery>,
    @InjectRepository(DraftProject)
    private readonly draftProjectRepository: Repository<DraftProject>,
    @InjectRepository(DraftProjectAttachments)
    private readonly draftAttachmentRepository: Repository<DraftProjectAttachments>,
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
    private readonly dataSource: DataSource,
  ) {}

  async createProject(
    user: any,
    createProjectDto: CreateProjectDTO,
  ): Promise<Projects> {
    const queryRunner = this.dataSource.createQueryRunner();
    await queryRunner.connect();
    await queryRunner.startTransaction();
    try {
      const {
        name,
        description,
        projectImage,
        attachments,
        location,
        publicProject,
        projectType,
        projectNature,
        startDate,
        projectStatus,
        projectManager,
        landArea,
        totalBuildingArea,
        numberOfUnits,
        showUnitInformation,
        totalFloorArea,
        numberOfFloors,
        numberOfRooms,
        numberOfBathrooms,
        floor1Area,
        contactName,
        contactEmail,
        contactPhone,
      } = createProjectDto;

      // Validate the user
      const userFound = await this.findUserByClerkUserId(user.id);

      if (!userFound) {
        throw new BadRequestException(MESSAGES.ERROR_NOT_AUTHENTICATED);
      }

      // Create the project entity
      const newProject = this.projectRepository.create({
        name,
        description,
        projectImage,
        location,
        publicProject,
        projectType,
        projectNature,
        startDate,
        projectStatus,
        projectManager,
        landArea,
        totalBuildingArea,
        numberOfUnits,
        showUnitInformation,
        totalFloorArea,
        numberOfFloors,
        numberOfRooms,
        numberOfBathrooms,
        floor1Area,
        contactName,
        contactEmail,
        contactPhone,
        createdBy: userFound,
      });

      // Save the project using the query runner
      const savedProject = await queryRunner.manager.save(Projects, newProject);

      // Save the attachments, if provided
      if (attachments && attachments.length > 0) {
        const attachmentEntities = attachments.map((attachment) =>
          this.attachmentRepository.create({
            attachment,
            project: savedProject,
          }),
        );
        await queryRunner.manager.save(ProjectAttachments, attachmentEntities);
        savedProject.attachments = attachmentEntities;
      }

      // Commit the transaction
      await queryRunner.commitTransaction();

      return savedProject;
    } catch (error) {
      // Rollback the transaction in case of an error
      await queryRunner.rollbackTransaction();
      console.error('Error creating project:', error);
      throw new InternalServerErrorException('Failed to create project');
    } finally {
      // Release the query runner
      await queryRunner.release();
    }
  }

  async draftProject(
    user: any,
    createProjectDto: CreateProjectDTO,
  ): Promise<DraftProject> {
    const queryRunner = this.dataSource.createQueryRunner();
    await queryRunner.connect();
    await queryRunner.startTransaction();
    try {
      const {
        name,
        description,
        projectImage,
        attachments,
        location,
        publicProject,
        projectType,
        projectNature,
        startDate,
        projectStatus,
        projectManager,
        landArea,
        totalBuildingArea,
        numberOfUnits,
        showUnitInformation,
        totalFloorArea,
        numberOfFloors,
        numberOfRooms,
        numberOfBathrooms,
        floor1Area,
        contactName,
        contactEmail,
        contactPhone,
      } = createProjectDto;

      // Validate the user
      const userFound = await this.findUserByClerkUserId(user.id);

      if (!userFound) {
        throw new BadRequestException(MESSAGES.ERROR_NOT_AUTHENTICATED);
      }

      // Create the project entity
      const newProject = this.draftProjectRepository.create({
        name,
        description,
        projectImage,
        location,
        publicProject,
        projectType,
        projectNature,
        startDate,
        projectStatus,
        projectManager,
        landArea,
        totalBuildingArea,
        numberOfUnits,
        showUnitInformation,
        totalFloorArea,
        numberOfFloors,
        numberOfRooms,
        numberOfBathrooms,
        floor1Area,
        contactName,
        contactEmail,
        contactPhone,
        createdBy: userFound,
      });

      // Save the project using the query runner
      const savedProject = await queryRunner.manager.save(
        DraftProject,
        newProject,
      );

      // Save the attachments, if provided
      if (attachments && attachments.length > 0) {
        const attachmentEntities = attachments.map((attachment) =>
          this.draftAttachmentRepository.create({
            attachment,
            draftProject: savedProject,
          }),
        );
        await queryRunner.manager.save(
          DraftProjectAttachments,
          attachmentEntities,
        );
        savedProject.attachments = attachmentEntities;
      }

      // Commit the transaction
      await queryRunner.commitTransaction();

      return savedProject;
    } catch (error) {
      // Rollback the transaction in case of an error
      await queryRunner.rollbackTransaction();
      console.error('Error creating project:', error);
      throw new InternalServerErrorException('Failed to create project');
    } finally {
      // Release the query runner
      await queryRunner.release();
    }
  }

  async getMyProjects(req: any): Promise<Projects[]> {
    try {
      const { search } = req.query;
      const user = req.user;
      const userFound = await this.findUserByClerkUserId(user.id);
      // Create a query object
      const query: any = {
        createdBy: userFound.id,
      };

      // Add search condition if `search` parameter is provided
      if (search) {
        query.name = ILike(`%${search}%`);
      }

      // Fetch all projects matching the query
      const projects = await this.projectRepository.find({
        where: query,
        relations: ['attachments', 'createdBy'], // Include relations as needed
      });

      return projects;
    } catch (error) {
      console.error('Error fetching projects:', error);
      throw new InternalServerErrorException('Failed to fetch projects');
    }
  }

  async getProjectDetails(projectId: number): Promise<Projects> {
    try {
      // Fetch the project by ID
      const project = await this.projectRepository.findOne({
        where: { id: projectId },
        relations: ['attachments', 'createdBy', 'tenders', 'projectGalleries'], // Include relations as needed
      });

      if (!project) {
        throw new BadRequestException(MESSAGES.PROJECT_NOT_FOUND);
      }

      return project;
    } catch (error) {
      console.error('Error fetching project details:', error);
      throw new InternalServerErrorException('Failed to fetch project details');
    }
  }

  async uploadProjectDocument(
    createProjectAttachmentDTO: CreateProjectAttachmentDTO,
  ): Promise<ProjectAttachments> {
    try {
      const { attachment, projectId } = createProjectAttachmentDTO;
      // Fetch the project by ID
      const project = await this.projectRepository.findOne({
        where: { id: projectId },
      });

      if (!project) {
        throw new BadRequestException(MESSAGES.PROJECT_NOT_FOUND);
      }

      // Create a new attachment entity
      const newAttachment = this.attachmentRepository.create({
        attachment,
        project,
      });

      // Save the attachment
      return await this.attachmentRepository.save(newAttachment);
    } catch (error) {
      console.error('Error uploading project document:', error);
      throw new InternalServerErrorException(
        'Failed to upload project document',
      );
    }
  }

  async uploadProjectGallery(
    createProjectGalleryDTO: CreateProjectAttachmentDTO,
  ): Promise<ProjectGallery> {
    try {
      const { attachment, projectId } = createProjectGalleryDTO;
      // Fetch the project by ID
      const project = await this.projectRepository.findOne({
        where: { id: projectId },
      });

      if (!project) {
        throw new BadRequestException(MESSAGES.PROJECT_NOT_FOUND);
      }

      // Create a new attachment entity
      const newAttachment = this.galleryRepository.create({
        attachment,
        project,
      });

      // Save the attachment
      return await this.galleryRepository.save(newAttachment);
    } catch (error) {
      console.error('Error uploading project photo:', error);
      throw new InternalServerErrorException('Failed to upload project photo');
    }
  }

  async updateProjectGallery(
    updateProjectGalleryDTO: UpdateProjectAttachmentDTO,
    galleryId: number,
  ): Promise<ProjectGallery> {
    try {
      const { attachment } = updateProjectGalleryDTO;
      // Fetch the project by ID
      const gallery = await this.galleryRepository.findOne({
        where: { id: galleryId },
      });

      if (!gallery) {
        throw new BadRequestException(MESSAGES.GALLERY_NOT_FOUND);
      }

      // Create a new attachment entity
      return await this.galleryRepository.save({ id: galleryId, attachment });
      
    } catch (error) {
      console.error('Error updating project photo:', error);
      throw new InternalServerErrorException(
        'Failed to updating project photo',
      );
    }
  }

  // Utitlity function to find a user by clerkUserId
  private async findUserByClerkUserId(clerkUserId: string): Promise<User> {
    const userFound = await this.userRepository.findOne({
      where: {
        clerkUserId,
      },
    });
    if (!userFound) {
      throw new ConflictException(MESSAGES.ERROR_NOT_AUTHENTICATED);
    }
    return userFound;
  }
}
