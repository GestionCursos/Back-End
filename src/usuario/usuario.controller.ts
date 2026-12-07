import { Controller, Get, Post, Body, Patch, Param, Delete, Request } from '@nestjs/common';
import { UsuarioService } from './usuario.service';
import { CreateUsuarioDto } from './dto/create-usuario.dto';
import { UpdateUsuarioDto } from './dto/update-usuario.dto';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';

@Controller('usuario')
@ApiTags('Usuarios')
@ApiBearerAuth('firebase')
export class UsuarioController {
  constructor(private readonly usuarioService: UsuarioService) { }

  @Post()
  @ApiOperation({ summary: 'Crear o sincronizar el usuario autenticado' })
  create(@Body() createUsuarioDto: CreateUsuarioDto, @Request() rec) {
    return this.usuarioService.create(createUsuarioDto, rec.userUid);
  }
  @Get('dashboard')
  @ApiOperation({ summary: 'Obtener datos del dashboard del usuario autenticado' })
  getDashboardData(@Request() req) {
    const uid = req.userUid;
    return this.usuarioService.getDashboardData(uid);
  }
  
  @Get('firebase/:uid')
  @ApiOperation({ summary: 'Buscar un usuario por UID de Firebase' })
  findOneByFirebaseUid(@Param('uid') uid: string) {
    return this.usuarioService.findOne(uid);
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
    console.log(req.userUid)
    return this.usuarioService.findRol(req.userUid);
  }
}
