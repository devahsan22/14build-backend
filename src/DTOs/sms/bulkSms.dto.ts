import { IsString, IsArray, ArrayNotEmpty, IsNotEmpty } from 'class-validator';

export class BulkSmsDto {
    @IsArray()
    @ArrayNotEmpty()
    userIds: number[];

    @IsString()
    @IsNotEmpty()
    message: string;
}