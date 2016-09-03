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
import { MaterialAttachment } from './materialAttachments.entity';
import { SoqBidMaterial } from './bidMaterial.entity';

@Entity('soqJobMaterials')
export class SoqJobMaterial {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'varchar', nullable: false })
  unit: string;

  @Column({ type: 'int', nullable: false })
  quantity: number;

  @Column({ type: 'varchar', nullable: true })
  description: string;

  @Column({ type: 'float', nullable: false })
  unitRate: number;

  @Column({ type: 'float', nullable: false })
  totalCost: number;

  @Column({ type: 'varchar', nullable: false })
  productLink: string;

  @ManyToOne(() => SoqJobs, (job) => job.materials, {
    nullable: false,
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'jobId' })
  job: SoqJobs;

  @OneToOne(() => SoqBidMaterial, (bidMaterial) => bidMaterial.jobMaterial)
  bidMaterial: SoqBidMaterial;

  @OneToMany(() => MaterialAttachment, (attachment) => attachment.material, {
    cascade: true,
  })
  attachments: MaterialAttachment[];
}
