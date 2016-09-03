import {
  BadRequestException,
  Controller,
  NotFoundException,
  Param,
  Put,
  Req,
  UseGuards,
  Post,
  Body
} from '@nestjs/common';
import { CreateJobDto } from '../../DTOs/soqJobs/createJob.dto';
import { SoqClientService } from './soq-client.service';
import { ClerkAuthGuard } from '../../guards/clerk-auth.guard';
import { SoqJobs } from 'src/entities/soqJobs.entity';
import { UpdateJobDto } from 'src/DTOs/soqJobs/updateJob.dto';
import { MESSAGES } from 'src/constants/errors/errors.constants';

@Controller('soqClient')
export class SoqClientController {
  constructor(private readonly soqClientService: SoqClientService) {}

  @Post('createJob')
  @UseGuards(ClerkAuthGuard)
  async createJob(
    @Body() createJobDto: CreateJobDto,
    @Req() req: any,
  ): Promise<SoqJobs> {
    const user = req.user;
    return await this.soqClientService.createJob(user, createJobDto);
  }

  @Put(':id')
  async updateJob(@Param('id') id: number, @Body() updateJobDto: UpdateJobDto) {
    const job = await this.soqClientService.findOneById(id);
    if (!job) {
      throw new NotFoundException(MESSAGES.JOB_NOT_FOUND);
    }

    try {
      return await this.soqClientService.updateJob(id, updateJobDto);
    } catch (error) {
      throw new BadRequestException(error.message);
    }
  }
}
