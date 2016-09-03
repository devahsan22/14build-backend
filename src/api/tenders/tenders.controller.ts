import { Body, Controller, Get, Param, Post, Req, UseGuards } from '@nestjs/common';
import { TendersService } from './tenders.service';
import { CreateTenderDto } from '../../DTOs/tenders/createTender.dto';
import { ClerkAuthGuard } from '../../guards/clerk-auth.guard';
import { Tender } from '../../entities/tenders.entity';

@Controller('tenders')
export class TendersController {
  constructor(private readonly tendersService: TendersService) {}

  @Post('create')
  @UseGuards(ClerkAuthGuard)
  async createTender(
    @Body() createTenderDto: CreateTenderDto,
    @Req() req: any,
  ): Promise<Tender> {
    const user = req.user;
    return this.tendersService.createTender(user, createTenderDto);
  }

  @Get('getAllTenders')
  @UseGuards(ClerkAuthGuard)
  async getAllTenders(@Req() req: any): Promise<Tender[]> {
    const user = req.user;
    return this.tendersService.getAllTenders(user);
  }

  @Get('getTender/:tenderId')
  @UseGuards(ClerkAuthGuard)
  async getTender(@Param('tenderId') tenderId: number, @Req() req: any): Promise<Tender> {
    const user = req.user;
    return this.tendersService.getTender(tenderId, user);
  }

  @Get('getTenderFromProject/:projectId')
  @UseGuards(ClerkAuthGuard)
  async getTenderFromProject(@Param('projectId') projectId: number, @Req() req: any): Promise<Tender[]> {
    return this.tendersService.getTenderFromProject(projectId);
  }
}
