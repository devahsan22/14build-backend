import { SubUserInvitaionStatus } from 'src/constants/enums/users.enum';
import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
  OneToOne,
} from 'typeorm';
import { User } from './users.entity';
import { Roles } from './roles.entity';
import { Category } from './category.entity';
import { Projects } from './projects.entity';
import { BusinessType } from './businessType.entity';

@Entity('invitedUsers')
export class InvitedUsers {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({unique: true})
  email: string;

  // Many invited users can have the same role
  @ManyToOne(() => Roles, { eager: true, nullable: true })
  @JoinColumn()
  role: Roles;

  // Many invited users can belong to the same category
  @ManyToOne(() => Category, { eager: true })
  @JoinColumn()
  category: Category;

  // Many invited users can be associated with the same project
  @ManyToOne(() => Projects, { eager: true, nullable: true })
  @JoinColumn()
  project: Projects;

  @Column()
  invitationToken: string;

  @Column({
    type: 'enum',
    enum: SubUserInvitaionStatus,
    default: SubUserInvitaionStatus.Pending,
  })
  invitationStatus: SubUserInvitaionStatus;

  // The user who invited this user
  @ManyToOne(() => User, (user) => user.invitedUsers, { onDelete: 'CASCADE' })
  invitedBy: User;

  // Each invited user corresponds to a User entity
  @OneToOne(() => User, (user) => user.invitedUser, {
    eager: true,
    cascade: true,
  })
  @JoinColumn()
  user: User;

  // Each invited user can have one BusinessType
  @ManyToOne(() => BusinessType, { eager: true, nullable: true })
  @JoinColumn({ name: 'businessType_id' })
  businessType: BusinessType;
}
