import { Body, Controller, Param, Post, Req, UseGuards } from '@nestjs/common';
import { CreateSoqBidDto } from 'src/DTOs/soqBids/createSoqBid.dto';
import { SoqBid } from 'src/entities/soqBid.entity';
import { SoqBidService } from './soq-bid.service';
import { ClerkAuthGuard } from 'src/guards/clerk-auth.guard';
import { AwardBidDto } from 'src/DTOs/soqBids/awardBids.dto';
import { AwardedBids } from 'src/entities/bidsAwarded.entity';

@Controller('soqBidder')
export class SoqBidController {
    constructor(private readonly soqBidService: SoqBidService) {}
   
    @Post("createBid")
    @UseGuards(ClerkAuthGuard)
    async create(@Body() createSoqBidDto: CreateSoqBidDto, @Req() req: any): Promise<SoqBid> {
      const user = req.user;
      return this.soqBidService.create(user, createSoqBidDto);
    }

    @Post("viewBidDetails/:bidId")
    @UseGuards(ClerkAuthGuard)
    async viewBidDetails(@Param("bidId") bidId: number, @Req() req: any): Promise<SoqBid> {
      const user = req.user;
      return this.soqBidService.viewBidDetails(user, bidId);
    }

    @Post("awardBid")
    @UseGuards(ClerkAuthGuard)
    async awardBid(@Body() awardBidDto: AwardBidDto, @Req() req: any): Promise<AwardedBids> {
      const user = req.user;
      return this.soqBidService.awardBid(user, awardBidDto);
    }
}
