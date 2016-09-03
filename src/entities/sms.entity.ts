import { Entity, Column, PrimaryGeneratedColumn, ManyToOne } from 'typeorm';
import { User } from './users.entity';

@Entity()
export class Sms {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => User, (user) => user.receivedSms, { nullable: false })
  sentTo: User;

  @Column()
  sms: string;

  @ManyToOne(() => User, (user) => user.sentSms, { nullable: false })
  sentBy: User;
}
