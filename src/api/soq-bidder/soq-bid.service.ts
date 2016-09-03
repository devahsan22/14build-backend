import { ConflictException, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { MESSAGES } from 'src/constants/errors/errors.constants';
import { AwardBidDto } from 'src/DTOs/soqBids/awardBids.dto';
import { CreateSoqBidDto } from 'src/DTOs/soqBids/createSoqBid.dto';
import { SoqBidLabor } from 'src/entities/bidLabor.entity';
import { BidLaborNotes } from 'src/entities/bidLaborNotes.entity';
import { SoqBidMaterial } from 'src/entities/bidMaterial.entity';
import { BidMaterialAttachment } from 'src/entities/bidMaterialAttachments.entity';
import { AwardedBids } from 'src/entities/bidsAwarded.entity';
import { SoqBid } from 'src/entities/soqBid.entity';
import { SupportingDocuments } from 'src/entities/soqBidSupportingDocuments.entity';
import { SoqJobs } from 'src/entities/soqJobs.entity';
import { User } from 'src/entities/users.entity';
import { Repository } from 'typeorm';

@Injectable()
export class SoqBidService {
  constructor(
    @InjectRepository(SoqBid)
    private readonly soqBidRepository: Repository<SoqBid>,

    @InjectRepository(SoqBidMaterial)
    private readonly soqBidMaterialRepository: Repository<SoqBidMaterial>,

    @InjectRepository(SoqBidLabor)
    private readonly soqBidLaborRepository: Repository<SoqBidLabor>,

    @InjectRepository(SupportingDocuments)
    private readonly supportingDocumentsRepository: Repository<SupportingDocuments>,

    @InjectRepository(BidLaborNotes)
    private readonly bidLaborNotesRepository: Repository<BidLaborNotes>,

    @InjectRepository(BidMaterialAttachment)
    private readonly bidMaterialAttachmentRepository: Repository<BidMaterialAttachment>,

    @InjectRepository(User)
    private readonly userRepository: Repository<User>,

    @InjectRepository(SoqJobs)
    private readonly soqJobRepository: Repository<SoqJobs>,

    @InjectRepository(AwardedBids)
    private readonly awardedBidsRepository: Repository<AwardedBids>,
  ) {}

  async create(user: any, createSoqBidDto: CreateSoqBidDto): Promise<SoqBid> {
    const { materials, labors, documents, jobId, ...soqBidData } = createSoqBidDto;
    const userFound = await this.findUserByClerkUserId(user.id);
    // Start a transaction
    const queryRunner =
      this.soqBidRepository.manager.connection.createQueryRunner();
    await queryRunner.startTransaction();

    try {
      const job = await this.soqJobRepository.findOne({ where: { id: jobId } });
      if (!job) {
        throw new Error(MESSAGES.JOB_NOT_FOUND);
      }
      // Create the new SoqBid entity
      const soqBid = this.soqBidRepository.create({
        ...soqBidData,
        job,
        createdBy: userFound,
      });
      await queryRunner.manager.save(soqBid);

      // If materials are provided, create material entities and attachments
      if (materials?.length) {
        const materialEntities = materials.map((materialDto) => {
          const material = this.soqBidMaterialRepository.create(materialDto);
          material.bid = soqBid;
          return material;
        });
        const createdMaterials = await queryRunner.manager.save(
          SoqBidMaterial,
          materialEntities,
        );

        // Create material attachments
        for (const materialDto of materials) {
          if (materialDto?.attachments.length) {
            const attachmentEntities = materialDto.attachments.map(
              (attachmentDto) => {
                const attachment =
                  this.bidMaterialAttachmentRepository.create(attachmentDto);
                attachment.material = createdMaterials.find(
                  (m) => m.jobMaterial?.id === materialDto.jobMaterialId,
                );
                return attachment;
              },
            );
            await queryRunner.manager.save(
              BidMaterialAttachment,
              attachmentEntities,
            );
          }
        }
      }

      // If labors are provided, create labor entities and labor notes
      if (labors?.length) {
        const laborEntities = labors?.map((laborDto) => {
          const labor = this.soqBidLaborRepository.create(laborDto);
          labor.bid = soqBid;
          return labor;
        });
        const createdLabors = await queryRunner.manager.save(
          SoqBidLabor,
          laborEntities,
        );

        // Create labor notes
        for (const laborDto of labors) {
          if (laborDto?.notes?.length) {
            const noteEntities = laborDto?.notes?.map((noteDto) => {
              const note = this.bidLaborNotesRepository.create(noteDto);
              note.labor = createdLabors.find(
                (l) => l.jobLabor?.id === laborDto.jobLabourId,
              );
              return note;
            });
            await queryRunner.manager.save(BidLaborNotes, noteEntities);
          }
        }
      }

      // If documents are provided, create document entities
      if (documents?.length) {
        const documentEntities = documents?.map((documentDto) => {
          const document =
            this.supportingDocumentsRepository.create(documentDto);
          document.bid = soqBid;
          return document;
        });
        await queryRunner.manager.save(SupportingDocuments, documentEntities);
      }

      // Commit the transaction
      await queryRunner.commitTransaction();

      return soqBid;
    } catch (error) {
      // If an error occurs, rollback the transaction
      await queryRunner.rollbackTransaction();
      // Log the error (you can also log this to a file or external service)
      console.error('Error creating SoqBid:', error);
      throw error; // Re-throw the error so the caller can handle it
    } finally {
      // Release the query runner
      await queryRunner.release();
    }
  }

  async viewBidDetails(user: any, bidId: number): Promise<SoqBid>{
    try {
      const bid = await this.soqBidRepository.findOne({
        where: { id: bidId },
        relations: [
          'materials',       // Include related materials
          'labors',          // Include related labors
          'documents',       // Include supporting documents
          'createdBy',       // Include the user who created the bid
          'job',             // Include the related job
        ],
      });
      if(!bid) throw new Error(MESSAGES.BID_NOT_FOUND)
      return bid;
    } catch (error) {
      console.error('Error fetching bid details:', error);
      throw new Error('Failed to fetch bid details');
    }
  }

  async awardBid(user: any, awardBitDto: AwardBidDto): Promise<AwardedBids> {
    try {
      const {bidId, awardedToId} = awardBitDto;
      const userFound = await this.findUserByClerkUserId(user.id);
      const bid = await this.soqBidRepository.findOne({
        where: {
          id: bidId
        }
      });
      if(!bid) throw new Error(MESSAGES.BID_NOT_FOUND);

      const awardedTo = await this.userRepository.findOne({
        where: {
          id: awardedToId
        }
      });
      if(!awardedTo) throw new Error(MESSAGES.BID_AWARDED_TO_USER_NOT_FOUND);

      const awardedBid = this.awardedBidsRepository.create({
        bid,
        awardedBy: userFound,
        awardedTo,
      });

      return awardedBid;

    } catch (error) {
      console.error('Error awarding bid:', error);
      throw new Error('Failed to award bid');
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
