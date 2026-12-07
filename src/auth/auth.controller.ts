import { Body, Controller, Post } from '@nestjs/common';
import { ApiOperation, ApiTags } from '@nestjs/swagger';
import { Public } from 'src/guard/decorators/public.decorator';
import { CreateBetterAuthUserDto } from './dto/create-better-auth-user.dto';
import { AuthService } from './auth.service';

@ApiTags('Better Auth')
@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Public()
  @Post('registro')
  @ApiOperation({
    summary: 'Crear un usuario con correo y contraseña',
  })
  create(@Body() dto: CreateBetterAuthUserDto) {
    return this.authService.createUser(dto);
  }
}
