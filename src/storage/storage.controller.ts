import {
  BadRequestException,
  Body,
  Controller,
  Get,
  NotFoundException,
  Post,
  Query,
  Req,
  Res,
  UploadedFile,
  UseInterceptors,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import {
  ApiBody,
  ApiConsumes,
  ApiOperation,
  ApiQuery,
  ApiTags,
} from '@nestjs/swagger';
import type { Request, Response } from 'express';
import { randomUUID } from 'crypto';
import { extname } from 'path';
import { Public } from 'src/guard/decorators/public.decorator';
import { StorageService } from './storage.service';

interface UploadedFilePayload {
  originalname: string;
  mimetype: string;
  buffer: Buffer;
  size: number;
}

const ALLOWED_FOLDERS = new Set([
  'general',
  'usuarios',
  'autoridades',
  'eventos',
  'requisitos',
  'solicitudes',
]);

const ALLOWED_MIME_TYPES = new Set([
  'image/jpeg',
  'image/png',
  'image/webp',
  'image/gif',
  'application/pdf',
  'application/msword',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  'application/vnd.ms-excel',
  'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
]);

@Controller('storage')
@ApiTags('Storage')
export class StorageController {
  constructor(private readonly storageService: StorageService) {}

  @Public()
  @Post('upload')
  @UseInterceptors(
    FileInterceptor('file', {
      limits: { fileSize: 10 * 1024 * 1024 },
    }),
  )
  @ApiConsumes('multipart/form-data')
  @ApiBody({
    schema: {
      type: 'object',
      required: ['file'],
      properties: {
        file: { type: 'string', format: 'binary' },
        folder: { type: 'string', example: 'eventos' },
      },
    },
  })
  @ApiOperation({ summary: 'Subir un archivo al almacenamiento RustFS' })
  async uploadFile(
    @UploadedFile() file: UploadedFilePayload | undefined,
    @Body('folder') folder: string | undefined,
    @Req() req: Request,
  ) {
    if (!file) {
      throw new BadRequestException('No se proporcionó ningún archivo');
    }

    if (!ALLOWED_MIME_TYPES.has(file.mimetype)) {
      throw new BadRequestException(
        'Tipo de archivo no permitido. Usa JPG, PNG, WEBP, GIF, PDF, DOCX o XLSX.',
      );
    }

    const safeFolder =
      folder && ALLOWED_FOLDERS.has(folder.trim().toLowerCase())
        ? folder.trim().toLowerCase()
        : 'general';

    const originalExt = extname(file.originalname || '').toLowerCase();
    const safeBaseName = (file.originalname || 'archivo')
      .replace(originalExt, '')
      .replace(/[^a-zA-Z0-9_-]/g, '_')
      .slice(0, 60);

    const key = `uploads/${safeFolder}/${randomUUID()}-${safeBaseName || 'archivo'}${originalExt}`;
    await this.storageService.uploadFile(
      file.buffer,
      key,
      file.mimetype || 'application/octet-stream',
    );

    const baseUrl = (
      process.env.BETTER_AUTH_URL || `${req.protocol}://${req.get('host')}`
    ).replace(/\/+$/, '');

    return {
      key,
      url: `${baseUrl}/storage/file?key=${encodeURIComponent(key)}`,
    };
  }

  @Public()
  @Get('file')
  @ApiQuery({ name: 'key', required: true, example: 'uploads/eventos/archivo.png' })
  @ApiOperation({ summary: 'Obtener un archivo almacenado en RustFS' })
  async getFile(@Query('key') key: string, @Res() res: Response) {
    if (
      !key ||
      !key.startsWith('uploads/') ||
      key.includes('..') ||
      key.includes('\\')
    ) {
      throw new BadRequestException('Clave de archivo inválida');
    }

    try {
      const { buffer, contentType } =
        await this.storageService.getObjectWithMetadata(key);
      res.setHeader('Content-Type', contentType);
      res.setHeader('X-Content-Type-Options', 'nosniff');
      res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
      return res.send(buffer);
    } catch {
      throw new NotFoundException('Archivo no encontrado');
    }
  }
}
