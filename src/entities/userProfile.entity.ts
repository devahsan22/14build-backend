import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  OneToMany,
  OneToOne,
  JoinColumn,
} from 'typeorm';
import { UserGallery } from './userGallery.entity';
import { User } from './users.entity';
// import { BusinessType } from './businessType.entity';

@Entity('userProfile')
export class UserProfile {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'varchar', nullable: true })
  profile: string;
  
  @Column({ type: 'varchar', nullable: true })
  name: string;

  @Column({ type: 'varchar', unique: true, nullable: false })
  email: string;
 
  @Column()
  businessType: string;

  @Column({ type: 'varchar', nullable: true })
  location: string;

  @Column({ type: 'text', nullable: true })
  Description: string;

  @Column({ type: 'int', nullable: true })
  year: number;

  @Column({ type: 'int', nullable: true })
  employeeCount: number;

  @Column({ type: 'varchar', nullable: true })
  specialities: string;

  @OneToMany(() => UserGallery, (userGallery) => userGallery.userProfile, { cascade: true }) // Added cascade
  userGallery: UserGallery[];

   // JoinColumn specifies the foreign key relationship in UserProfile
   @OneToOne(() => User, (user) => user.userProfile)
   @JoinColumn({ name: 'userId' }) // The foreign key column name should be 'userId'
   user: User;

  @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
  createdAt: Date;

  @Column({ type: 'timestamp', nullable: true, onUpdate: 'CURRENT_TIMESTAMP' })
  updatedAt: Date;
}
