import { Controller, Get, Post, Body, Request } from '@nestjs/common';
import { UsuarioService } from './usuario.service';
import { CreateAdminUsuarioDto } from './dto/create-admin-usuario.dto';
import { Public } from 'src/guard/decorators/public.decorator';
import { ApiCookieAuth, ApiOperation, ApiTags } from '@nestjs/swagger';

@Controller('admin')
@ApiTags('Administracion')
export class userAdminController {
  constructor(private readonly usuarioService: UsuarioService) { }

  @Get('usuarrios-admin')
  @Public()
  @ApiOperation({ summary: 'Listar usuarios administradores' })
  usuariosAdmin() {
    return this.usuarioService.getUsuariosAdmin();
  }

  @Post('usuarios')
  @ApiCookieAuth('session')
  @ApiOperation({ summary: 'Crear un usuario administrador o desarrollador' })
  createAdminUsuario(@Body() dto: CreateAdminUsuarioDto, @Request() req) {
    return this.usuarioService.createAdminUsuario(dto, req.user.id);
  }
}


  

