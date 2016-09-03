import { Module } from '@nestjs/common';
import { SoqBidService } from './soq-bid.service';
import { SoqBidController } from './soq-bid.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { SoqBid } from 'src/entities/soqBid.entity';
import { SoqBidMaterial } from 'src/entities/bidMaterial.entity';
import { SoqBidLabor } from 'src/entities/bidLabor.entity';
import { SupportingDocuments } from 'src/entities/soqBidSupportingDocuments.entity';
import { BidLaborNotes } from 'src/entities/bidLaborNotes.entity';
import { BidMaterialAttachment } from 'src/entities/bidMaterialAttachments.entity';
import { User } from 'src/entities/users.entity';
import { SoqJobs } from 'src/entities/soqJobs.entity';
import { AwardedBids } from 'src/entities/bidsAwarded.entity';

@Module({
    imports: [
      TypeOrmModule.forFeature([
        SoqBid,
        SoqBidMaterial,
        SoqBidLabor,
        SupportingDocuments,
        BidLaborNotes,
        BidMaterialAttachment,
        User,
        SoqJobs,
        AwardedBids
      ])
    ],
  providers: [SoqBidService],
  controllers: [SoqBidController]
})
export class SoqBidModule {}
