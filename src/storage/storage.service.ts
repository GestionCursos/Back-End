import { Injectable, OnModuleDestroy } from '@nestjs/common';
import {
  GetObjectCommand,
  PutObjectCommand,
  S3Client,
} from '@aws-sdk/client-s3';
import { getSignedUrl } from '@aws-sdk/s3-request-presigner';

@Injectable()
export class StorageService implements OnModuleDestroy {
  private readonly bucket: string;
  private readonly client: S3Client;
  private readonly signingClient: S3Client;

  constructor() {
    const endpoint = this.getRequiredEnv('RUSTFS_ENDPOINT');
    const publicEndpoint = process.env.RUSTFS_PUBLIC_ENDPOINT || endpoint;
    const region = process.env.RUSTFS_REGION || 'us-east-1';
    const credentials = {
      accessKeyId: this.getRequiredEnv('RUSTFS_USER'),
      secretAccessKey: this.getRequiredEnv('RUSTFS_PASS'),
    };

    this.bucket = this.getRequiredEnv('RUSTFS_BUCKET');
    this.client = this.createClient(endpoint, region, credentials);
    this.signingClient =
      publicEndpoint === endpoint
        ? this.client
        : this.createClient(publicEndpoint, region, credentials);
  }

  async uploadFile(
    buffer: Buffer,
    key: string,
    contentType: string,
  ): Promise<string> {
    await this.client.send(
      new PutObjectCommand({
        Bucket: this.bucket,
        Key: key,
        Body: buffer,
        ContentType: contentType,
      }),
    );

    return key;
  }

  async getObject(key: string): Promise<Buffer> {
    const { buffer } = await this.getObjectWithMetadata(key);
    return buffer;
  }

  async getObjectWithMetadata(
    key: string,
  ): Promise<{ buffer: Buffer; contentType: string }> {
    const response = await this.client.send(
      new GetObjectCommand({ Bucket: this.bucket, Key: key }),
    );
    if (!response.Body) {
      throw new Error(`RustFS returned an empty object for key "${key}"`);
    }

    return {
      buffer: Buffer.from(await response.Body.transformToByteArray()),
      contentType: response.ContentType || 'application/octet-stream',
    };
  }

  async createDownloadUrl(keyOrUrl: string): Promise<string> {
    if (/^https?:\/\//i.test(keyOrUrl)) {
      return keyOrUrl;
    }

    return getSignedUrl(
      this.signingClient,
      new GetObjectCommand({ Bucket: this.bucket, Key: keyOrUrl }),
      { expiresIn: 3600 },
    );
  }

  onModuleDestroy() {
    this.client.destroy();
    if (this.signingClient !== this.client) {
      this.signingClient.destroy();
    }
  }

  private createClient(
    endpoint: string,
    region: string,
    credentials: { accessKeyId: string; secretAccessKey: string },
  ): S3Client {
    return new S3Client({
      endpoint,
      region,
      credentials,
      forcePathStyle: true,
    });
  }

  private getRequiredEnv(name: string): string {
    const value = process.env[name];
    if (!value) {
      throw new Error(`${name} environment variable is required`);
    }
    return value;
  }
}
