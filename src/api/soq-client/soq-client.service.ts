import {
  ConflictException,
  Injectable,
  InternalServerErrorException,
  NotFoundException,
} from '@nestjs/common';
import { SoqJobs } from '../../entities/soqJobs.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { CreateJobDto } from 'src/DTOs/soqJobs/createJob.dto';
import { User } from 'src/entities/users.entity';
import { MESSAGES } from 'src/constants/errors/errors.constants';
import { DataSource, Repository } from 'typeorm';
import { Projects } from 'src/entities/projects.entity';
import { UpdateJobDto } from 'src/DTOs/soqJobs/updateJob.dto';

@Injectable()
export class SoqClientService {
  constructor(
    @InjectRepository(SoqJobs)
    private readonly soqClientRepository: Repository<SoqJobs>,
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
    @InjectRepository(Projects)
    private readonly projectRepository: Repository<Projects>,
    private readonly dataSource: DataSource,
  ) {}

  async createJob(user: any, createJobDto: CreateJobDto): Promise<SoqJobs> {
    const { name, description, projectId } = createJobDto;

    try {
      // Find the user by their Clerk User ID
      const userFound = await this.findUserByClerkUserId(user.id);

      // Find the project associated with the user
      const project = await this.projectRepository.findOne({
        where: {
          id: projectId,
          createdBy: { id: userFound.id },
        },
      });
      if (!project) throw new NotFoundException(MESSAGES.PROJECT_NOT_FOUND);

      const lastJob = await this.soqClientRepository.findOne({
        order: { id: 'DESC' }, // Order by ID in descending order to get the last job
      });

      let newJobId = 'JOB-00001'; // Default for the first job
      if (lastJob?.jobId) {
        const lastNumericPart = parseInt(lastJob.jobId.split('-')[1], 10); // Extract the numeric part
        const incrementedNumericPart = (lastNumericPart + 1).toString().padStart(5, '0'); // Increment and pad with zeros
        newJobId = `JOB-${incrementedNumericPart}`;
      }
      // Create the job entity
      const job = this.soqClientRepository.create({
        jobId: newJobId,
        name,
        description,
        project,
        createdBy: userFound,
      });

      // Save the job to the database
      return await this.soqClientRepository.save(job);
    } catch (error) {
      if (error instanceof NotFoundException) {
        // Rethrow known exceptions to propagate them properly
        throw error;
      }
      // Handle unknown exceptions
      throw new InternalServerErrorException(
        'An error occurred while creating the job.',
      );
    }
  }

  async findOneById(id: number): Promise<SoqJobs | undefined> {
    const job = await this.soqClientRepository.findOne({
      where: { id },
      relations: ['materials', 'materials.attachments', 'labor', 'labor.notes'],
    });
    if (!job) throw new Error(MESSAGES.JOB_NOT_FOUND);
    return job;
  }

  async updateJob(id: number, updateJobDto: UpdateJobDto): Promise<SoqJobs> {
    try {
      return await this.dataSource.transaction(async () => {
        const job = await this.findOneById(id)
  
        // Update top-level job fields
        Object.assign(job, updateJobDto);
  
        // Handle materials update
        if (updateJobDto.materials) {
          const updatedMaterials = [];
          for (const materialDto of updateJobDto.materials) {
            let existingMaterial = job.materials.find((m) => m.id === materialDto.id);
  
            if (existingMaterial) {
              Object.assign(existingMaterial, materialDto);
  
              // Handle attachments for the material
              if (materialDto.attachments) {
                existingMaterial.attachments = existingMaterial.attachments || [];
                const updatedAttachments = [];
                for (const attachmentDto of materialDto.attachments) {
                  let existingAttachment = existingMaterial.attachments.find((a) => a.id === attachmentDto.id);
  
                  if (existingAttachment) {
                    Object.assign(existingAttachment, attachmentDto);
                    updatedAttachments.push(existingAttachment);
                  } else {
                    const newAttachment = { ...attachmentDto };
                    updatedAttachments.push(newAttachment);
                  }
                }
                existingMaterial.attachments = updatedAttachments;
              }
  
              updatedMaterials.push(existingMaterial);
            } else {
              const newMaterial = { ...materialDto, attachments: [] };
  
              if (materialDto.attachments) {
                newMaterial.attachments = materialDto.attachments.map((attachmentDto) => ({
                  ...attachmentDto,
                }));
              }
  
              updatedMaterials.push(newMaterial);
            }
          }
          job.materials = updatedMaterials;
        }
  
        // Handle labor update
        if (updateJobDto.labor) {
          const updatedLabor = [];
          for (const laborDto of updateJobDto.labor) {
            let existingLabor = job.labor.find((l) => l.id === laborDto.id);
  
            if (existingLabor) {
              Object.assign(existingLabor, laborDto);
  
              // Handle notes for the labor
              if (laborDto.notes) {
                existingLabor.notes = existingLabor.notes || [];
                const updatedNotes = [];
                for (const noteDto of laborDto.notes) {
                  let existingNote = existingLabor.notes.find((n) => n.id === noteDto.id);
  
                  if (existingNote) {
                    Object.assign(existingNote, noteDto);
                    updatedNotes.push(existingNote);
                  } else {
                    const newNote = { ...noteDto };
                    updatedNotes.push(newNote);
                  }
                }
                existingLabor.notes = updatedNotes;
              }
  
              updatedLabor.push(existingLabor);
            } else {
              const newLabor = { ...laborDto, notes: [] };
  
              if (laborDto.notes) {
                newLabor.notes = laborDto.notes.map((noteDto) => ({
                  ...noteDto,
                }));
              }
  
              updatedLabor.push(newLabor);
            }
          }
          job.labor = updatedLabor;
        }
  
        // Save the job with updated relations
        return await this.soqClientRepository.save(job);
      });
    } catch (error) {
      console.error(`Error updating Job with ID ${id}: ${error.message}`);
      throw new Error(`Failed to update Job with ID ${id}: ${error.message}`);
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
