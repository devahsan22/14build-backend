import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  OneToMany,
  ManyToOne,
} from 'typeorm';
import { SoqBidMaterial } from './bidMaterial.entity';
import { SoqBidLabor } from './bidLabor.entity';
import { SupportingDocuments } from './soqBidSupportingDocuments.entity';
import { User } from './users.entity';
import { SoqJobs } from './soqJobs.entity';

@Entity('soqBids') // Updated table name for consistency
export class SoqBid {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'float', nullable: false, default: 0 })
  totalMaterialCost: number;

  @Column({ type: 'float', nullable: false, default: 0 })
  totalLaborCost: number; // Fixed typo

  @Column({ type: 'float', nullable: false, default: 0 })
  totalBid: number;

  @Column({ type: 'text', nullable: true }) // Adjust nullable as needed
  tenderNotes: string;

  @Column({ type: 'timestamp', nullable: false })
  startDate: Date; // Updated type for consistency

  @Column({ type: 'timestamp', nullable: false })
  endDate: Date; // Updated type for consistency

  @OneToMany(() => SoqBidMaterial, (material) => material.bid, {
    cascade: true, // Optional: Enables cascading for inserts/updates
    eager: true, // Optional: Automatically load related materials
  })
  materials: SoqBidMaterial[];

  @OneToMany(() => SoqBidLabor, (labor) => labor.bid, {
    cascade: true, // Optional: Enables cascading for inserts/updates
    eager: true, // Optional: Automatically load related materials
  })
  labors: SoqBidLabor[];

  @OneToMany(() => SupportingDocuments, (document) => document.bid, {
    cascade: true, // Optional: Enables cascading for inserts/updates
    eager: true, // Optional: Automatically load related materials
  })
  documents: SupportingDocuments[];

  @ManyToOne(() => User, (user) => user.bids, {
    eager: true,
    nullable: false,
  })
  createdBy: User;

  @ManyToOne(() => SoqJobs, (job) => job.bids, {
    eager: true, // Optional: Load the related job only when explicitly queried
  })
  job: SoqJobs;
  

  @Column({
    type: 'timestamp',
    default: () => 'CURRENT_TIMESTAMP',
    nullable: false,
  })
  createdAt: Date;

  @Column({
    type: 'timestamp',
    default: () => 'CURRENT_TIMESTAMP',
    onUpdate: 'CURRENT_TIMESTAMP',
    nullable: false,
  })
  updatedAt: Date;
}
