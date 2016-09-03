import { Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from "typeorm";
import { UserProfile } from "./userProfile.entity";

@Entity('userGallery')
export class UserGallery {
    @PrimaryGeneratedColumn()
    id: number;

    @Column({ type: 'varchar', nullable: false })
    imageUrl: string;

    @ManyToOne(() => UserProfile, (userProfile) => userProfile.userGallery)
    @JoinColumn({ name: 'userProfileId' }) // Ensure this column exists in your database
    userProfile: UserProfile;
}
