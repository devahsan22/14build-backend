import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  ManyToMany,
  JoinTable,
} from 'typeorm';
import { Projects } from './projects.entity';
import { User } from './users.entity';
import { Privacy } from '../constants/enums/soq.enum';
import { SoqJobs } from './soqJobs.entity';

@Entity('tenders')
export class Tender {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'varchar', length: 255, nullable: false })
  name: string;

  @Column({ type: 'text', nullable: false })
  description: string;

  @Column({ type: 'timestamp', nullable: false })
  startDate: Date;

  @Column({ type: 'timestamp', nullable: false })
  endDate: Date;

  @Column({
    type: 'enum',
    enum: Privacy,
    default: Privacy.PUBLIC,
    nullable: false,
  })
  privacy: Privacy;

  @ManyToOne(() => Projects, (project) => project.tenders, {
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

  @ManyToOne(() => User, (user) => user.tenders, {
    eager: true,
    nullable: false,
  })
  createdBy: User;

  @ManyToMany(() => SoqJobs, (job) => job.tenders, { eager: true, nullable: true })
  @JoinTable() // Defines the join table for the ManyToMany relation
  jobs: SoqJobs[];
}
