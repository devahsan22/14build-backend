import { BusinessType, KYCIdType, KYCType } from 'src/constants/enums/kyc.enum';
import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  OneToOne,
  JoinColumn,
} from 'typeorm';
import { User } from './users.entity';

@Entity('kyc')
export class KYC {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'enum', enum: KYCType, nullable: true })
  kycType: KYCType;

  @Column({ type: 'varchar', nullable: true })
  fullName: string;

  @Column({ type: 'varchar', nullable: true })
  dateOfBirth: Date;

  @Column({ type: 'varchar', nullable: true })
  residentialAddress: string;

  @Column({ type: 'enum', enum: KYCIdType, nullable: true })
  idType: KYCIdType;

  @Column({ type: 'varchar', nullable: true })
  idDoc: string;

  @Column({ type: 'varchar', nullable: true })
  idNumber: string;

  @Column({ type: 'varchar', nullable: true })
  companyName: string;

  @Column({ type: 'varchar', nullable: true })
  NZBN: string;

  @Column({ type: 'varchar', nullable: true })
  directorFullName: string;

  @Column({ type: 'enum', enum: BusinessType, nullable: true })
  businessType: string;

  // One-to-One relationship with User
  @OneToOne(() => User)
  @JoinColumn()
  user: User;

  @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP', nullable: false })
  createdAt: Date;

  @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP', onUpdate: 'CURRENT_TIMESTAMP', nullable: false })
  updatedAt: Date;
}
