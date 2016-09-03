import {
  Entity,
  PrimaryGeneratedColumn,
  ManyToOne,
  JoinColumn,
  Column,
} from 'typeorm';
import { User } from './users.entity';
import { Category } from './category.entity';

@Entity('user_networks')
export class UserNetwork {
  @PrimaryGeneratedColumn()
  id: number;

  // The user who adds another user to the network
  @ManyToOne(() => User, (user) => user.networksInitiated, {
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'initiator_id' })
  initiator: User;

  // The user being added to the network
  @ManyToOne(() => User, (user) => user.networksReceived, {
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'receiver_id' })
  receiver: User;

  // A name for the network
  @Column({ type: 'varchar', nullable: false })
  name: string;

  // Relationship with Category
  @ManyToOne(() => Category, (category) => category.userNetworks, {
    nullable: false,
  })
  @JoinColumn({ name: 'category_id' })
  category: Category;
}
