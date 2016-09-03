import { Injectable, InternalServerErrorException } from '@nestjs/common';
import {
  S3Client,
  GetObjectCommand,
  DeleteObjectCommand,
  HeadObjectCommand,
} from '@aws-sdk/client-s3';
import { getSignedUrl } from '@aws-sdk/s3-request-presigner';
import { fromEnv } from '@aws-sdk/credential-providers';
import { MESSAGES } from '../../constants/errors/errors.constants';

@Injectable()
export class S3Service {
  private readonly client: S3Client;

  constructor() {
    this.client = new S3Client({
      region: process.env.AWS_REGION,
      credentials: fromEnv(),
    });
  }

  async upload(file: any) {
    try {
      if (!file?.key) {
        throw new Error(MESSAGES.FILE_NOT_FOUND);
      }

      const fileUrl = await this.generateSignedUrl(file?.key);

      return fileUrl;
    } catch (error: any) {
      console.error('Error uploading file:', error);
      throw new InternalServerErrorException(MESSAGES.FILE_UPLOAD_ERROR);
    }
  }

  /**
   * Generate a signed URL for accessing S3 files
   * @param key - The S3 object key
   * @returns The signed URL and metadata
   */
  async generateSignedUrl(
    key: string,
  ): Promise<{ generatedUrl: string; metadata: any }> {
    const metadataCommand = new HeadObjectCommand({
      Bucket: process.env.AWS_S3_BUCKET,
      Key: key,
    });

    const metadata = await this.client.send(metadataCommand);

    const command = new GetObjectCommand({
      Bucket: process.env.AWS_S3_BUCKET,
      Key: key,
    });

    const generatedUrl = await getSignedUrl(this.client, command, {
      expiresIn: 604800, // 7 days
    });

    return { generatedUrl, metadata };
  }

  /**
   * Delete an object from S3
   * @param key - The S3 object key
   */
  async deleteS3Object(key: string): Promise<void> {
    const input = {
      Bucket: process.env.AWS_S3_BUCKET,
      Key: key,
    };

    const command = new DeleteObjectCommand(input);
    await this.client.send(command);
  }

  /**
   * Extract the key from a URL
   * @param url - The full S3 URL or key
   * @returns The extracted key
   */
  extractKeyFromUrl(url: string): string {
    if (!/^https?:\/\//i.test(url)) {
      return url;
    }

    const urlObject = new URL(url);
    return urlObject.pathname.substring(1);
  }

  /**
   * Extract metadata for an S3 object
   * @param key - The S3 object key
   * @returns The metadata
   */
  async extractMetaData(key: string): Promise<any> {
    const params = {
      Bucket: process.env.AWS_S3_BUCKET,
      Key: key,
    };

    try {
      const command = new HeadObjectCommand(params);
      const data = await this.client.send(command);
      return data;
    } catch (err) {
      console.error(
        `Error generating signed URL for key ${key}:`,
        err.message || err,
      );
      throw err;
    }
  }

  async updateAttachmentsUrls(
    modelInstance: any,
    fields: string[],
  ): Promise<any> {
    const isDataValue = Boolean(modelInstance.dataValues);

    await Promise.all(
      fields.map(async (fieldName) => {
        const value = isDataValue
          ? modelInstance.dataValues[fieldName]
          : modelInstance[fieldName];

        if (value) {
          const signedUrl = await this.generateSignedUrl(value);
          if (isDataValue) {
            modelInstance.dataValues[fieldName] = signedUrl;
          } else {
            modelInstance[fieldName] = signedUrl;
          }
        }
      }),
    );

    return modelInstance;
  }
}
