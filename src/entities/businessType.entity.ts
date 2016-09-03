import { Entity, PrimaryGeneratedColumn, Column, ManyToOne } from 'typeorm';
import { User } from './users.entity';

@Entity()
export class BusinessType {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  businessName: string;

  @ManyToOne(() => User, (user) => user.businessTypes, { onDelete: 'CASCADE' })
  createdBy: User;
}
