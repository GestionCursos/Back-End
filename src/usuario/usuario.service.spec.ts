import { ForbiddenException } from '@nestjs/common';
import { DataSource, Repository } from 'typeorm';
import type { AuthService } from 'src/auth/auth.service';
import type { BetterAuthUser } from 'src/auth/entities/better-auth-user.entity';
import type { FacultadService } from 'src/facultad/facultad.service';
import type { Usuario } from './entities/usuario.entity';

jest.mock('src/auth/auth.service', () => ({
  AuthService: class AuthService {},
}));

import { UsuarioService } from './usuario.service';

describe('UsuarioService.createAdminUsuario', () => {
  const createService = (requesterRol: string | null) => {
    const usuarioRepository = {
      findOneBy: jest.fn().mockResolvedValue(
        requesterRol ? { authUserId: 'admin-1', rol: requesterRol } : null,
      ),
      create: jest.fn((data) => data),
      save: jest.fn(async (data) => data),
    } as unknown as Repository<Usuario>;

    const betterAuthUserRepository = {
      delete: jest.fn().mockResolvedValue({ affected: 1 }),
    } as unknown as Repository<BetterAuthUser>;

    const authService = {
      createUser: jest.fn().mockResolvedValue({
        id: 'new-auth-id',
        email: 'admin2@example.com',
      }),
    } as unknown as AuthService;

    const service = new UsuarioService(
      usuarioRepository,
      betterAuthUserRepository,
      {} as FacultadService,
      {} as DataSource,
      authService,
    );

    return { service, usuarioRepository, betterAuthUserRepository, authService };
  };

  it('creates a Better Auth account and Personas profile when called by primary admin', async () => {
    const { service, authService, usuarioRepository } = createService('admin');

    const result = await service.createAdminUsuario(
      {
        nombres: 'Ana',
        apellidos: 'Lopez',
        correo: 'admin2@example.com',
        telefono: '0999999999',
        password: 'Password123',
        rol: 'admin2',
      },
      'admin-1',
    );

    expect(authService.createUser).toHaveBeenCalledWith({
      email: 'admin2@example.com',
      password: 'Password123',
    });
    expect(usuarioRepository.save).toHaveBeenCalledWith(
      expect.objectContaining({
        authUserId: 'new-auth-id',
        rol: 'admin2',
        estado: 'activo',
      }),
    );
    expect(result.authUserId).toBe('new-auth-id');
  });

  it('rejects non-admin callers with ForbiddenException', async () => {
    const { service } = createService('estudiante');

    await expect(
      service.createAdminUsuario(
        {
          nombres: 'Ana',
          apellidos: 'Lopez',
          correo: 'admin2@example.com',
          password: 'Password123',
          rol: 'admin2',
        },
        'student-1',
      ),
    ).rejects.toBeInstanceOf(ForbiddenException);
  });
});
