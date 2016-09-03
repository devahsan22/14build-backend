import {
    Entity,
    PrimaryGeneratedColumn,
    Column,
    ManyToOne,
    JoinColumn,
  } from 'typeorm';
import { SoqBidLabor } from './bidLabor.entity';

  
  @Entity('bidLaborNotes')
  export class BidLaborNotes {
    @PrimaryGeneratedColumn()
    id: number;
  
    @Column({ type: 'varchar', nullable: false })
    note: string;
  
    @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP', nullable: false })
    createdAt: Date;
  
    @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP', onUpdate: 'CURRENT_TIMESTAMP', nullable: false })
    updatedAt: Date;
  
    @ManyToOne(() => SoqBidLabor, (labor) => labor.notes, {
      nullable: false,
      onDelete: 'CASCADE',
    })
    @JoinColumn({ name: 'laborId' })
    labor: SoqBidLabor;
  }
  