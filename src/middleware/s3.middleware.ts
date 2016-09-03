import * as multerS3 from 'multer-s3';
import { S3Client } from '@aws-sdk/client-s3';
import { Injectable } from '@nestjs/common';

@Injectable()
export class S3Middleware {
  private readonly s3: S3Client;

  constructor() {
    this.s3 = new S3Client({
      region: process.env.AWS_REGION,
      credentials: {
        accessKeyId: process.env.AWS_ACCESS_KEY_ID,
        secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY,
      },
    });
  }

  createMulterOptions() {
    return {
      storage: multerS3({
        s3: this.s3,
        bucket: process.env.AWS_S3_BUCKET,
        contentType: multerS3.AUTO_CONTENT_TYPE,
        metadata: (req, file, cb) => {
          cb(null, {
            fieldName: file.fieldname,
            'x-amz-meta-fileName': file.originalname,
          });
        },
        key: (req, file, cb) => {
          const uniqueName = `${Date.now().toString()}-${file.originalname}`;
          cb(null, uniqueName);
        },
      }),
    };
  }
}
