import { Entity, PrimaryGeneratedColumn, Column, ManyToOne } from 'typeorm';
import { Projects } from './projects.entity';

@Entity('projectGallery')
export class ProjectGallery {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'varchar', nullable: false })
  attachment: string; // URL or file path for the attachment

  @ManyToOne(() => Projects, (project) => project.projectGalleries, {
    onDelete: 'CASCADE',
  })
  project: Projects; // Many attachments belong to one project

  @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
  createdAt: Date;

  @Column({
    type: 'timestamp',
    default: () => 'CURRENT_TIMESTAMP',
    onUpdate: 'CURRENT_TIMESTAMP',
  })
  updatedAt: Date;
}
