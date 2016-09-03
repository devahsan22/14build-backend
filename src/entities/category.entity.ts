import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  OneToMany,
  ManyToOne,
} from 'typeorm';
import { User } from './users.entity';
import { UserNetwork } from './userNetwork.entity';

@Entity('categories')
export class Category {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'varchar', nullable: false })
  name: string;

  @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
  createdAt: Date;

  @Column({ type: 'timestamp', nullable: true, onUpdate: 'CURRENT_TIMESTAMP' })
  updatedAt: Date;

  // Admin User who created this category (One Admin can create many categories)
  @ManyToOne(() => User, (user) => user.categories, { nullable: false })
  createdBy: User;

  // Relationship with UserNetwork
  @OneToMany(() => UserNetwork, (userNetwork) => userNetwork.category)
  userNetworks: UserNetwork[];
}
