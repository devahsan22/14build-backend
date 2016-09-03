import { Entity, PrimaryGeneratedColumn, Column, ManyToOne } from 'typeorm';
import { User } from './users.entity';
import { Projects } from './projects.entity';

@Entity('dailyLogs')
export class DailyLogs {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'date', nullable: false })
  logDate: Date;

  @Column({ type: 'text', nullable: false })
  logDescription: string;

  @Column({ type: 'varchar', nullable: false })
  weatherCondition: string;

  @Column({ type: 'varchar', nullable: false })
  temperature: string;

  @Column({ type: 'int', nullable: false })
  crewSize: number;

  @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
  createdAt: Date;

  @Column({ type: 'timestamp', nullable: true, onUpdate: 'CURRENT_TIMESTAMP' })
  updatedAt: Date;

  // Admin User who created this category (One Admin can create many categories)
  @ManyToOne(() => User, (user) => user.categories, { nullable: false })
  createdBy: User;

  // Relationship to Projects
  @ManyToOne(() => Projects, (project) => project.dailyLogs, {
    nullable: false,
  })
  project: Projects;
}
