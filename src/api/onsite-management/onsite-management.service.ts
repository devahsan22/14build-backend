import { ConflictException, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { MESSAGES } from 'src/constants/errors/errors.constants';
import { CreateDailyLogDto } from 'src/DTOs/onsite-management/createDailyLogs.dto';
import { DailyLogs } from 'src/entities/dailyLogs.entity';
import { Projects } from 'src/entities/projects.entity';
import { User } from 'src/entities/users.entity';
import { Repository } from 'typeorm';

@Injectable()
export class OnsiteManagementService {
  constructor(
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,

    @InjectRepository(DailyLogs)
    private readonly logRepository: Repository<DailyLogs>,

    @InjectRepository(Projects)
    private readonly projectsRepository: Repository<Projects>,
  ) {}

  async createDailyLogs(
    user: any,
    createDailyLogs: CreateDailyLogDto,
  ): Promise<DailyLogs> {
    const { projectId, ...logs } = createDailyLogs;
    const userFound = await this.findUserByClerkUserId(user.id);
    const project = await this.projectsRepository.findOne({
      where: {
        id: projectId,
      },
    });
    if (!project) throw new Error(MESSAGES.PROJECT_NOT_FOUND);

    const dailyLog = this.logRepository.create({
      ...logs,
      createdBy: { id: userFound.id },
      project,
    });

    return await this.logRepository.save(dailyLog);
  }

  async listAllLogs(user: any): Promise<DailyLogs[]>{
    const userFound = await this.findUserByClerkUserId(user.id);

    const logs = await this.logRepository.find({
        where: {
            createdBy: {id: userFound.id}
        },
        order: {
            createdAt: 'DESC'
        }
    });

    return logs;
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
