import { Body, Controller, Get, Post, Req, UseGuards } from '@nestjs/common';
import { CreateDailyLogDto } from 'src/DTOs/onsite-management/createDailyLogs.dto';
import { DailyLogs } from 'src/entities/dailyLogs.entity';
import { ClerkAuthGuard } from 'src/guards/clerk-auth.guard';
import { OnsiteManagementService } from './onsite-management.service';

@Controller('onsite-management')
export class OnsiteManagementController {
  constructor(private readonly onsiteService: OnsiteManagementService) {}
  @Post('createDailyLogs')
  @UseGuards(ClerkAuthGuard)
  async createDailyLogs(
    @Body() createDailyLogs: CreateDailyLogDto,
    @Req() req: any,
  ): Promise<DailyLogs> {
    const user = req.user;
    return this.onsiteService.createDailyLogs(user, createDailyLogs);
  }

  @Get('listAllLogs')
  @UseGuards(ClerkAuthGuard)
  async listAllLogs(
    @Req() req: any,
  ): Promise<DailyLogs[]> {
    const user = req.user;
    return this.onsiteService.listAllLogs(user);
  }
}
