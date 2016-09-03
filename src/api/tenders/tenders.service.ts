import {
  BadRequestException,
  ConflictException,
  Injectable,
  InternalServerErrorException,
  NotFoundException,
  UnauthorizedException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { MESSAGES } from 'src/constants/errors/errors.constants';
import { CreateTenderDto } from 'src/DTOs/tenders/createTender.dto';
import { Projects } from 'src/entities/projects.entity';
import { SoqJobs } from 'src/entities/soqJobs.entity';
import { Tender } from 'src/entities/tenders.entity';
import { User } from 'src/entities/users.entity';
import { In, Repository } from 'typeorm';

@Injectable()
export class TendersService {
  constructor(
    @InjectRepository(Tender)
    private readonly tendersRepository: Repository<Tender>,

    @InjectRepository(User)
    private readonly userRepository: Repository<User>,

    @InjectRepository(Projects)
    private readonly projectsRepository: Repository<Projects>,
    @InjectRepository(SoqJobs)
    private readonly jobsRepository: Repository<SoqJobs>,
  ) {}

  async createTender(
    user: any,
    createTenderDto: CreateTenderDto,
  ): Promise<Tender> {
    const {
      name,
      description,
      startDate,
      endDate,
      privacy,
      projectId,
      jobIds,
    } = createTenderDto;

    try {
      // Validate the user
      const userFound = await this.findUserByClerkUserId(user.id);

      // Validate the project
      const project = await this.projectsRepository.findOne({
        where: {
          id: projectId,
          createdBy: { id: userFound.id },
        },
      });
      if (!project) throw new NotFoundException(MESSAGES.PROJECT_NOT_FOUND);

      // Fetch associated jobs if jobIds are provided
      let jobs = [];
      if (jobIds?.length > 0) {
        jobs = await this.jobsRepository.find({
          where: {
            id: In(jobIds),
          },
        });
        if (jobs.length !== jobIds.length) {
          throw new BadRequestException(MESSAGES.INVALID_JOB_IDS);
        }
      }

      // Create the tender entity
      const tender = this.tendersRepository.create({
        name,
        description,
        startDate,
        endDate,
        privacy: privacy,
        project,
        createdBy: userFound,
        jobs,
      });

      // Save the tender
      return await this.tendersRepository.save(tender);
    } catch (error) {
      if (
        error instanceof NotFoundException ||
        error instanceof BadRequestException
      ) {
        throw error;
      }
      throw new InternalServerErrorException(
        'An error occurred while creating the tender.',
      );
    }
  }

  async getAllTenders(user: any): Promise<Tender[]> {
    try {
      const userFound = await this.findUserByClerkUserId(user.id);
      const tenders = await this.tendersRepository.find({
        where: {
          createdBy: { id: userFound.id },
        },
      });
      return tenders;
    } catch (error) {
      if (
        error instanceof NotFoundException ||
        error instanceof ConflictException
      ) {
        throw error;
      }
      throw new InternalServerErrorException(
        'An error occurred while fetching the tenders.',
      );
    }
  }

  async getTender(tenderId: number, user: User): Promise<Tender | null> {
    try {
      const tender = await this.tendersRepository.findOne({
        where: { id: tenderId },
        relations: [
          'jobs',
          'jobs.materials',
          'jobs.labor',
          'jobs.bids',
          'projects',
          'projects.attachments',
        ],
      });

      if (!tender) {
        throw new Error(MESSAGES.TENDER_NOT_FOUND);
      }

      return tender;
    } catch (error) {
      console.error(`Error fetching tender with ID ${tenderId}:`, error);

      // Handle specific error types, if needed
      if (error instanceof UnauthorizedException) {
        throw new Error('You are not authorized to access this tender');
      }

      // Re-throw error for further handling, or return null to indicate failure
      throw error; // Or: return null;
    }
  }

  async getTenderFromProject(projectId: number): Promise<Tender[]> {
    try {
      const project = await this.projectsRepository.findOne({
        where: { id: projectId },
      });

      if (!project) {
        throw new Error(MESSAGES.PROJECT_NOT_FOUND);
      }

      const tenders = await this.tendersRepository.find({
        where: { project },
      });

      return tenders;
    } catch (error) {
      console.error(`Error fetching tenders for project with ID ${projectId}:`, error);
      throw new InternalServerErrorException("An error occurred while fetching the tenders.");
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
