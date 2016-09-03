import { Entity, PrimaryGeneratedColumn, Column, ManyToOne } from 'typeorm';
import { Projects } from './projects.entity';
import { DraftProject } from './draftProjects.entity';

@Entity('draftProjectAttachments')
export class DraftProjectAttachments {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'varchar', nullable: false })
  attachment: string; // URL or file path for the attachment

  @ManyToOne(() => Projects, (project) => project.attachments, {
    onDelete: 'CASCADE',
  })
  draftProject: DraftProject; // Many attachments belong to one project

  @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
  createdAt: Date;

  @Column({
    type: 'timestamp',
    default: () => 'CURRENT_TIMESTAMP',
    onUpdate: 'CURRENT_TIMESTAMP',
  })
  updatedAt: Date;
}
