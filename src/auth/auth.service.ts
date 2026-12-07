import {
  ConflictException,
  Injectable,
} from '@nestjs/common';
import { auth } from 'src/lib/auth';
import { BetterAuthUserDto } from './dto/create-better-auth-user.dto';

@Injectable()
export class AuthService {
  async createUser(dto: BetterAuthUserDto) {
    const email = dto.email.trim().toLowerCase();

    try {
      const result = await auth.api.signUpEmail({
        body: {
          name: email,
          email,
          password: dto.password,
        },
      });

      return {
        id: result.user.id,
        name: result.user.name,
        email: result.user.email,
        emailVerified: result.user.emailVerified,
        createdAt: result.user.createdAt,
      };
    } catch (error: unknown) {
      if (
        typeof error === 'object' &&
        error !== null &&
        'statusCode' in error &&
        (error.statusCode === 400 || error.statusCode === 403)
      ) {
        throw new ConflictException('Ya existe una cuenta con ese correo');
      }

      throw error;
    }
  }
  async loginUser(dto: BetterAuthUserDto): Promise<Response> {
    return auth.api.signInEmail({
      body: {
        email: dto.email.trim().toLowerCase(),
        password: dto.password,
      },
      asResponse: true,
    });
  }
}
