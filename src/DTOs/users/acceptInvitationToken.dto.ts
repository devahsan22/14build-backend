import { IsNotEmpty, IsString } from 'class-validator';

export class AcceptInvitationDTO {
    @IsNotEmpty()
    @IsString()
    invitationToken: string;

    @IsNotEmpty()
    @IsString()
    password: string;
}