import { IsString, IsDate } from 'class-validator';

export class CreateBidMaterialAttachmentDto {
  @IsString()
  attachment: string;
}
