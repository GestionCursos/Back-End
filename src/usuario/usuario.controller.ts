import { Controller, Get, Post, Body, Patch, Param, Delete, Request } from '@nestjs/common';
import { UsuarioService } from './usuario.service';
import { CreateUsuarioDto } from './dto/create-usuario.dto';
import { UpdateUsuarioDto } from './dto/update-usuario.dto';
import { ApiCookieAuth, ApiOperation, ApiTags } from '@nestjs/swagger';

@Controller('usuario')
@ApiTags('Usuarios')
@ApiCookieAuth('session')
export class UsuarioController {
  constructor(private readonly usuarioService: UsuarioService) { }

  @Post()
  @ApiOperation({ summary: 'Crear o sincronizar el usuario autenticado' })
  create(@Body() createUsuarioDto: CreateUsuarioDto, @Request() rec) {
    return this.usuarioService.create(createUsuarioDto, rec.user.id);
  }
  @Get('dashboard')
  @ApiOperation({ summary: 'Obtener datos del dashboard del usuario autenticado' })
  getDashboardData(@Request() req) {
    const uid = req.user.id;
    return this.usuarioService.getDashboardData(uid);
  }
  
  @Get('auth/:id')
  @ApiOperation({ summary: 'Buscar el perfil por ID de Better Auth' })
  findOneByAuthUserId(@Param('id') id: string) {
    return this.usuarioService.findOne(id);
  }
  
  @Get('evento/:id')
  @ApiOperation({ summary: 'Listar usuarios inscritos en un evento' })
  findAll(@Param('id') id: number) {
    return this.usuarioService.findUsuariosPorEvento(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Actualizar un usuario' })
  update(@Param('id') id: string, @Body() updateUsuarioDto: UpdateUsuarioDto) {
    return this.usuarioService.update(id, updateUsuarioDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Eliminar un usuario' })
  remove(@Param('id') id: string) {
    return this.usuarioService.remove(id);
  }

  @Get('rol')
  @ApiOperation({ summary: 'Obtener el rol del usuario autenticado' })
  findByRol(@Request() req) {
    return this.usuarioService.findRol(req.user.id);
  }
}
