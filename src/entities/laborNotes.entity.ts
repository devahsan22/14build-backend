import {
    Entity,
    PrimaryGeneratedColumn,
    Column,
    ManyToOne,
    JoinColumn,
  } from 'typeorm';
import { SoqJobLabor } from './soqJobLabor.entity';

  
  @Entity('laborNotes')
  export class Notes {
    @PrimaryGeneratedColumn()
    id: number;
  
    @Column({ type: 'varchar', nullable: false })
    note: string;
  
    @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP', nullable: false })
    createdAt: Date;
  
    @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP', onUpdate: 'CURRENT_TIMESTAMP', nullable: false })
    updatedAt: Date;
  
    @ManyToOne(() => SoqJobLabor, (labor) => labor.notes, {
      nullable: false,
      onDelete: 'CASCADE',
    })
    @JoinColumn({ name: 'laborId' })
    labor: SoqJobLabor;
  }
  