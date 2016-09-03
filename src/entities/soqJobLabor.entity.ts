import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
  OneToMany,
  OneToOne,
} from 'typeorm';
import { SoqJobs } from './soqJobs.entity';
import { Notes } from './laborNotes.entity';
import { SoqBidLabor } from './bidLabor.entity';

@Entity('labor')
export class SoqJobLabor {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'varchar', nullable: false })
  description: string;

  @Column({ type: 'int', nullable: false })
  estimatedStaff: number;

  @Column({ type: 'int', nullable: false })
  estimatedHours: number;

  @Column({ type: 'decimal', nullable: false })
  hourlyRate: number;

  @Column({ type: 'float', nullable: false })
  totalCost: number;

  @ManyToOne(() => SoqJobs, (job) => job.labor, {
    nullable: false,
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'jobId' })
  job: SoqJobs;

  @OneToOne(() => SoqBidLabor, (bidLabor) => bidLabor.jobLabor)
  bidLabor: SoqBidLabor;

  @OneToMany(() => Notes, (note) => note.labor, { cascade: true })
  notes: Notes[];
}
