import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  OneToMany,
  OneToOne,
  JoinColumn,
  ManyToOne,
} from 'typeorm';
import { BidMaterialAttachment } from './bidMaterialAttachments.entity';
import { SoqJobMaterial } from './soqJobMaterials.entity';
import { SoqBid } from './soqBid.entity';

@Entity('soqBidMaterials')
export class SoqBidMaterial {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'integer', nullable: true })
  bidderQuantity: number;

  @Column({ type: 'float', nullable: false })
  unitRate: number;

  @Column({ type: 'float', nullable: false })
  totalCost: number;

  @Column({ type: 'varchar', nullable: false })
  productLink: string;

  @OneToMany(() => BidMaterialAttachment, (attachment) => attachment.material, {
    cascade: true,
  })
  attachments: BidMaterialAttachment[];

  @OneToOne(() => SoqJobMaterial, (jobMaterial) => jobMaterial.bidMaterial, {
    cascade: true, // Optional: Cascade saves and updates
    nullable: false,
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'jobMaterialId' }) // Specifies the foreign key column
  jobMaterial: SoqJobMaterial;

  @OneToMany(() => SoqBidMaterial, (material) => material.bid, {
    cascade: true, // Optional: Enables cascading for inserts/updates
    eager: true,   // Optional: Automatically load related materials
  })
  materials: SoqBidMaterial[];

  @ManyToOne(() => SoqBid, (bid) => bid.materials, {
    nullable: false,
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'bidId' }) // Specifies the foreign key column
  bid: SoqBid;
}
