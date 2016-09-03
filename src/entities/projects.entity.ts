import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  OneToMany,
  ManyToOne,
} from 'typeorm';
import { ProjectAttachments } from './projectAttachments.entity';
import {
  ProjectNature,
  ProjectStatus,
  ProjectType,
} from '../constants/enums/projects.enum';
import { User } from './users.entity';
import { Tender } from './tenders.entity';
import { SoqJobs } from './soqJobs.entity';
import { DailyLogs } from './dailyLogs.entity';
import { ProjectGallery } from './projectGallery.entity';

@Entity('projects')
export class Projects {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'varchar', nullable: true })
  name: string;

  @Column({ type: 'text', nullable: true })
  description: string;

  @Column({ type: 'varchar', nullable: false })
  projectImage: string; // Assuming this is a file path or URL

  @OneToMany(() => ProjectAttachments, (attachment) => attachment.project, {
    cascade: true,
  })
  attachments: ProjectAttachments[]; // One project can have multiple attachments

  @OneToMany(() => ProjectGallery, (attachment) => attachment.project, {
    cascade: true,
  })
  projectGalleries: ProjectGallery[];

  @Column({ type: 'varchar', nullable: false })
  location: string;

  @Column({ type: 'boolean', default: false, nullable: true })
  publicProject: boolean;

  @Column({ type: 'enum', enum: ProjectType, nullable: false })
  projectType: ProjectType;

  @Column({ type: 'enum', enum: ProjectNature, nullable: false })
  projectNature: ProjectNature;

  @Column({ type: 'timestamp', nullable: false })
  startDate: Date;

  @Column({ type: 'enum', enum: ProjectStatus, nullable: false })
  projectStatus: ProjectStatus;

  @Column({ type: 'varchar', nullable: true })
  projectManager: string;

  @Column({ type: 'decimal', nullable: true })
  landArea: number;

  @Column({ type: 'decimal', nullable: true })
  totalBuildingArea: number;

  @Column({ type: 'int', nullable: true })
  numberOfUnits: number;

  @Column({ type: 'boolean', default: false, nullable: true })
  showUnitInformation: boolean;

  @Column({ type: 'decimal', nullable: true })
  totalFloorArea: number;

  @Column({ type: 'int', nullable: true })
  numberOfFloors: number;

  @Column({ type: 'int', nullable: true })
  numberOfRooms: number;

  @Column({ type: 'int', nullable: true })
  numberOfBathrooms: number;

  @Column({ type: 'decimal', nullable: true })
  floor1Area: number;

  @Column({ type: 'varchar', nullable: true })
  contactName: string;

  @Column({ type: 'varchar', nullable: true })
  contactEmail: string;

  @Column({ type: 'varchar', nullable: true })
  contactPhone: string;

  @OneToMany(() => Tender, (tender) => tender.project)
  tenders: Tender[]; // One project can have multiple tenders

  @OneToMany(() => SoqJobs, (job) => job.project)
  jobs: SoqJobs[]; // One project can have multiple tenders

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

  @ManyToOne(() => User, (user) => user.projects)
  createdBy: User;

  // Relationship to DailyLogs
  @OneToMany(() => DailyLogs, (dailyLog) => dailyLog.project, {
    cascade: true,
  })
  dailyLogs: DailyLogs[];
}
