import { Body, Controller, Post, Res } from '@nestjs/common';
import { ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';
import type { Response as ExpressResponse } from 'express';
import { Public } from 'src/guard/decorators/public.decorator';
import { AuthService } from './auth.service';
import { BetterAuthUserDto } from './dto/create-better-auth-user.dto';

@ApiTags('Better Auth')
@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Public()
  @Post('registro')
  @ApiOperation({
    summary: 'Crear un usuario con correo y contraseña',
  })
  create(@Body() dto: BetterAuthUserDto) {
    return this.authService.createUser(dto);
  }

  @Public()
  @Post('login')
  @ApiOperation({
    summary: 'Ingresar al sistema con correo y contraseña',
    description:
      'Crea una sesión Better Auth y devuelve la cookie de sesión HttpOnly.',
  })
  @ApiResponse({ status: 200, description: 'Sesión iniciada y cookie emitida.' })
  async login(
    @Body() dto: BetterAuthUserDto,
    @Res() response: ExpressResponse,
  ) {
    const result = await this.authService.loginUser(dto);
    const cookies = result.headers.getSetCookie();
    if (cookies.length > 0) {
      response.setHeader('Set-Cookie', cookies);
    }
    const body: unknown = await result.json();
    const responseBody =
      body && typeof body === 'object' && !Array.isArray(body)
        ? Object.fromEntries(
            Object.entries(body).filter(([key]) => key !== 'token'),
          )
        : body;

    return response.status(result.status).json(responseBody);
  }
}
