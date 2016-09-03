import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  OneToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { SoqBid } from './soqBid.entity';
import { User } from './users.entity';

@Entity('awardedBids')
export class AwardedBids {
  @PrimaryGeneratedColumn()
  id: number;

  @OneToOne(() => SoqBid)
  @JoinColumn()
  bid: SoqBid;

  @ManyToOne(() => User, (user) => user.awardedBids)
  @JoinColumn({ name: 'awardedById' })
  awardedBy: User;

  @ManyToOne(() => User, (user) => user.receivedAwards)
  @JoinColumn({ name: 'awardedToId' })
  awardedTo: User;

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
}
