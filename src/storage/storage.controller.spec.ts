import { BadRequestException, NotFoundException } from '@nestjs/common';
import type { Request, Response } from 'express';
import { StorageController } from './storage.controller';
import type { StorageService } from './storage.service';

describe('StorageController', () => {
  const createController = (overrides: Partial<StorageService> = {}) => {
    const storageService = {
      uploadFile: jest.fn().mockResolvedValue('uploads/eventos/test.png'),
      getObjectWithMetadata: jest.fn().mockResolvedValue({
        buffer: Buffer.from('img-bytes'),
        contentType: 'image/png',
      }),
      ...overrides,
    } as unknown as StorageService;

    return { controller: new StorageController(storageService), storageService };
  };

  it('uploads an allowed file into a sanitized folder and returns a backend download url', async () => {
    const { controller, storageService } = createController();
    const req = {
      protocol: 'http',
      get: jest.fn().mockReturnValue('localhost:3001'),
    } as unknown as Request;

    const result = await controller.uploadFile(
      {
        originalname: 'banner evento.png',
        mimetype: 'image/png',
        buffer: Buffer.from('png'),
        size: 3,
      },
      'eventos',
      req,
    );

    expect(storageService.uploadFile).toHaveBeenCalledWith(
      expect.any(Buffer),
      expect.stringMatching(/^uploads\/eventos\/[0-9a-f-]+-banner_evento\.png$/),
      'image/png',
    );
    expect(result.key).toMatch(/^uploads\/eventos\//);
    expect(result.url).toContain('/storage/file?key=');
  });

  it('rejects unsupported MIME types', async () => {
    const { controller } = createController();
    const req = {
      protocol: 'http',
      get: jest.fn().mockReturnValue('localhost:3001'),
    } as unknown as Request;

    await expect(
      controller.uploadFile(
        {
          originalname: 'payload.svg',
          mimetype: 'image/svg+xml',
          buffer: Buffer.from('<svg/>'),
          size: 6,
        },
        'eventos',
        req,
      ),
    ).rejects.toBeInstanceOf(BadRequestException);
  });

  it('rejects path traversal keys in getFile', async () => {
    const { controller } = createController();
    const res = {
      setHeader: jest.fn(),
      send: jest.fn(),
    } as unknown as Response;

    await expect(
      controller.getFile('uploads/../certificados/secret.pdf', res),
    ).rejects.toBeInstanceOf(BadRequestException);
  });

  it('streams uploaded file with content headers', async () => {
    const { controller } = createController();
    const res = {
      setHeader: jest.fn(),
      send: jest.fn().mockReturnThis(),
    } as unknown as Response;

    await controller.getFile('uploads/eventos/abc.png', res);

    expect(res.setHeader).toHaveBeenCalledWith('Content-Type', 'image/png');
    expect(res.setHeader).toHaveBeenCalledWith('X-Content-Type-Options', 'nosniff');
    expect(res.send).toHaveBeenCalledWith(Buffer.from('img-bytes'));
  });

  it('throws NotFoundException when file does not exist in storage', async () => {
    const { controller } = createController({
      getObjectWithMetadata: jest.fn().mockRejectedValue(new Error('NoSuchKey')),
    });
    const res = {
      setHeader: jest.fn(),
      send: jest.fn(),
    } as unknown as Response;

    await expect(
      controller.getFile('uploads/eventos/missing.png', res),
    ).rejects.toBeInstanceOf(NotFoundException);
  });
});
