import {
  Controller,
  Post,
  UploadedFile,
  UseInterceptors,
  Inject,
} from '@nestjs/common';
import { S3Service } from './s3.service';
import { FileInterceptor } from '@nestjs/platform-express';
import { S3Middleware } from '../../middleware/s3.middleware';

@Controller('uploads')
export class UploadController {
  constructor(
    private readonly s3Service: S3Service,
    @Inject(S3Middleware) private readonly s3Middleware: S3Middleware,
  ) {}

  @Post('file')
  @UseInterceptors(
    FileInterceptor('file', {
      storage: new S3Middleware().createMulterOptions().storage, // Use the middleware options
    }),
  )
  // 
  async uploadFile(@UploadedFile() file: any) {
    return await this.s3Service.upload(file);
  }
}
