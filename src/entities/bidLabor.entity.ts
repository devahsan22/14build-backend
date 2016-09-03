import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  OneToMany,
  OneToOne,
  JoinColumn,
  ManyToOne,
} from 'typeorm';
import { BidLaborNotes } from './bidLaborNotes.entity';
import { SoqJobLabor } from './soqJobLabor.entity';
import { SoqBid } from './soqBid.entity';

@Entity('bidLabor')
export class SoqBidLabor {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'int', nullable: false })
  bidderStaff: number;

  @Column({ type: 'int', nullable: false })
  bidderHours: number;

  @Column({ type: 'decimal', nullable: false })
  hourlyRate: number;

  @Column({ type: 'float', nullable: false })
  totalCost: number;

  @OneToMany(() => BidLaborNotes, (note) => note.labor, { cascade: true })
  notes: BidLaborNotes[];

  @OneToOne(() => SoqJobLabor, (jobLabor) => jobLabor.bidLabor, {
    cascade: true, // Optional: Cascade saves and updates
    nullable: false,
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'jobLabourId' }) // Specifies the foreign key column
  jobLabor: SoqJobLabor;

  @ManyToOne(() => SoqBid, (bid) => bid.labors, {
    nullable: false,
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'bidId' }) // Specifies the foreign key column
  bid: SoqBid;
}
