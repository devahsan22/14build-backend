import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UploadController } from './s3.controller';
import { S3Service } from './s3.service';
import { S3Middleware } from 'src/middleware/s3.middleware';


@Module({
  imports: [
    TypeOrmModule.forFeature([
    ])
  ],
  controllers: [UploadController],
  providers: [S3Service, S3Middleware]
})
export class S3Module {}
