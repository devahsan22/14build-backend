import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  Unique,
  ManyToMany,
  ManyToOne,
  OneToMany,
} from 'typeorm';
import { Tender } from './tenders.entity';
import { Projects } from './projects.entity';
import { User } from './users.entity';
import { JobStatus } from 'src/constants/enums/soq.enum';
import { SoqJobMaterial } from './soqJobMaterials.entity';
import { SoqJobLabor } from './soqJobLabor.entity';
import { SoqBid } from './soqBid.entity';

@Entity('jobs')
@Unique(['jobId'])
export class SoqJobs {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'varchar', nullable: false })
  jobId: string;

  @Column({ type: 'varchar', nullable: false })
  name: string;

  @Column({ type: 'varchar', nullable: true })
  description: string;

  @Column({
    type: 'enum',
    enum: JobStatus,
    default: JobStatus.DRAFT,
    nullable: false,
  })
  privacy: JobStatus;

  @Column({ type: 'float', nullable: true })
  grandTotal: number;
  
  @ManyToMany(() => Tender, (tender) => tender.jobs)
  tenders: Tender[];

  @ManyToOne(() => Projects, (project) => project.jobs, {
    eager: true,
    nullable: false,
  })
  project: Projects;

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

  @ManyToOne(() => User, (user) => user.jobs, {
    eager: true,
    nullable: false,
  })
  createdBy: User;

  @OneToMany(() => SoqJobMaterial, (material) => material.job, {
    cascade: true,
  })
  materials: SoqJobMaterial[];

  @OneToMany(() => SoqJobLabor, (labor) => labor.job, {
    cascade: true,
  })
  labor: SoqJobLabor[];

  @OneToMany(() => SoqBid, (bid) => bid.job)
  bids: SoqBid[];
}
