import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  OneToMany,
  OneToOne,
} from 'typeorm';
import { Roles } from './roles.entity';
import { KycStatus } from 'src/constants/enums/users.enum';
import { Projects } from './projects.entity';
import { Category } from './category.entity';
import { UserProfile } from './userProfile.entity';
import { InvitedUsers } from './invitedUsers.entity';
import { BusinessType } from './businessType.entity';
import { UserNetwork } from './userNetwork.entity';
import { Tender } from './tenders.entity';
import { SoqJobs } from './soqJobs.entity';
import { SoqBid } from './soqBid.entity';
// import { KYC } from './kyc.entity';
import { AwardedBids } from './bidsAwarded.entity';
import { Sms } from './sms.entity';

@Entity('users')
export class User {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'varchar', nullable: true })
  name: string;

  @Column({ type: 'varchar', unique: true, nullable: false })
  email: string;

  @Column({ type: 'varchar', nullable: true })
  phoneNumber: string;

  @Column({ type: 'enum', enum: KycStatus, default: KycStatus.Pending })
  kycStatus: KycStatus;

  // // One-to-One relationship with KYC
  // @OneToOne(() => KYC, (kyc) => kyc.user, { cascade: true, nullable: true })
  // @JoinColumn()
  // kyc: KYC;

  @Column({ type: 'varchar', nullable: true })
  country: string;

  @Column({ type: 'varchar', nullable: true })
  city: string;

  @Column({ type: 'varchar', nullable: true })
  industry: string;

  @Column({ type: 'varchar', unique: true, nullable: true })
  clerkUserId: string;

  @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
  createdAt: Date;

  @Column({ type: 'timestamp', nullable: true, onUpdate: 'CURRENT_TIMESTAMP' })
  updatedAt: Date;

  // Admin's role (One Admin can create many Roles)
  @OneToMany(() => Roles, (role) => role.createdBy)
  roles: Roles[];

  // Admin's Projects (One Admin can create many Projects)
  @OneToMany(() => Projects, (project) => project.createdBy)
  projects: Projects[];

  // Admin's Categories (One Admin can create many Categories)
  @OneToMany(() => Category, (category) => category.createdBy)
  categories: Category[];

  // One-to-One relationship with UserProfile
  @OneToOne(() => UserProfile, (userProfile) => userProfile.user, {
    cascade: true,
    nullable: true,
  })
  userProfile: UserProfile;

  @OneToMany(() => InvitedUsers, (invitedUsers) => invitedUsers.invitedBy)
  invitedUsers: InvitedUsers[];

  @OneToMany(() => BusinessType, (businessType) => businessType.createdBy)
  businessTypes: BusinessType[];

  // New relationship: Each invited user is also a User
  @OneToOne(() => InvitedUsers, (invitedUsers) => invitedUsers.user)
  invitedUser: InvitedUsers;

  // Users added to the network by this user
  @OneToMany(() => UserNetwork, (userNetwork) => userNetwork.initiator)
  networksInitiated: UserNetwork[];

  // Users who added this user to their network
  @OneToMany(() => UserNetwork, (userNetwork) => userNetwork.receiver)
  networksReceived: UserNetwork[];

  @OneToMany(() => Tender, (tender) => tender.createdBy)
  tenders: Tender[]; // One user can have multiple tenders

  @OneToMany(() => SoqJobs, (job) => job.createdBy)
  jobs: SoqJobs[]; // One user can have multiple tenders

  @OneToMany(() => SoqBid, (job) => job.createdBy)
  bids: SoqBid[]; // One user can have multiple tenders

  @OneToMany(() => AwardedBids, (awardedBid) => awardedBid.awardedBy)
  awardedBids: AwardedBids[]; // Bids this user has awarded

  @OneToMany(() => AwardedBids, (awardedBid) => awardedBid.awardedTo)
  receivedAwards: AwardedBids[];

  @OneToMany(() => Sms, (sms) => sms.sentBy)
  sentSms: Sms[];

  @OneToMany(() => Sms, (sms) => sms.sentTo)
  receivedSms: Sms[];
}
