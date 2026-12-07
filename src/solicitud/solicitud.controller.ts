import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  Request,
} from '@nestjs/common';
import { SolicitudService } from './solicitud.service';
import { CreateSolicitudDto } from './dto/create-solicitud.dto';
import { UpdateSolicitudDto } from './dto/update-solicitud.dto';
import { Public } from 'src/guard/decorators/public.decorator';
import { ApiBearerAuth, ApiBody, ApiOperation, ApiTags } from '@nestjs/swagger';

@Controller('solicitud')
@ApiTags('Solicitudes')
export class SolicitudController {
  constructor(private readonly solicitudService: SolicitudService) { }

  @Post()
  @Public()
  @ApiOperation({ summary: 'Crear una solicitud publica' })
  create(@Body() createSolicitudDto: CreateSolicitudDto) {
    return this.solicitudService.create(createSolicitudDto);
  }
  @Post('logeado')
  @ApiBearerAuth('firebase')
  @ApiOperation({ summary: 'Crear una solicitud asociada al usuario autenticado' })
  async createSolicitudUserLogeado(@Body() createSolicitudDto: CreateSolicitudDto, @Request() req) {
    try {
      return await this.solicitudService.create(createSolicitudDto, req.userUid);
    } catch (error) {
      console.error('Error al crear solicitud (logeado):', error);
      // Si el error tiene response (ValidationPipe), mostrar el mensaje
      if (error.response) {
        console.error('Detalles del error:', error.response);
      }
      throw error;
    }
  }

  @Get('solicitudesGenerales')
  @Public()
  @ApiOperation({ summary: 'Listar solicitudes generales' })
  findAllGeneral() {
    return this.solicitudService.findAllSolicitudGeneral();
  }

  @Get('buscar/:id')
  @ApiBearerAuth('firebase')
  @ApiOperation({ summary: 'Buscar una solicitud por identificador' })
  findOne(@Param('id') id: number) {
    return this.solicitudService.findOne(id);
  }

  @Patch('actualizar/:id')
  @ApiBearerAuth('firebase')
  @ApiOperation({ summary: 'Actualizar el estado de una solicitud' })
  update(
    @Param('id') id: number,
    @Body() updateSolicitudDto: UpdateSolicitudDto,
  ) {
    console.log('DTO recibido en PATCH /solicitud/actualizar/:id:', updateSolicitudDto);
    return this.solicitudService.actualizarEstado(id, updateSolicitudDto);
  }

  @Patch('asignar-colaborador/:id')
  @Public()
  @ApiBody({
    schema: {
      type: 'object',
      required: ['colaboradorGithub', 'repo'],
      properties: {
        colaboradorGithub: { type: 'string', example: 'usuario-github' },
        repo: { type: 'string', enum: ['backend', 'frontend'], example: 'backend' },
      },
    },
  })
  @ApiOperation({ summary: 'Asignar un colaborador de GitHub a una solicitud' })
  asignarColaborador(
    @Param('id') id: number,
    @Body('colaboradorGithub') colaboradorGithub: string,
    @Body('repo') repo: 'backend' | 'frontend',
  ) {
    return this.solicitudService.asignarColaborador(id, colaboradorGithub, repo);
  }

  @Patch('completar/:id')
  @ApiBearerAuth('firebase')
  @ApiBody({
    schema: {
      type: 'object',
      required: ['repo'],
      properties: {
        repo: { type: 'string', enum: ['backend', 'frontend'], example: 'backend' },
      },
    },
  })
  @ApiOperation({ summary: 'Marcar una solicitud como completada' })
  marcarComoCompletado(
    @Param('id') id: number,
    @Body('repo') repo: 'backend' | 'frontend',
  ) {
    return this.solicitudService.marcarComoCompletado(id, repo);
  }

  @Patch('cancelar/:id')
  @Public()
  @ApiOperation({ summary: 'Cancelar una solicitud' })
  marcarComoCancelado(@Param('id') id: number) {
    return this.solicitudService.marcarComoCancelado(id);
  }

  @Patch('iniciar-implementacion/:id')
  @ApiBearerAuth('firebase')
  @ApiOperation({ summary: 'Iniciar la implementacion de una solicitud' })
  iniciarImplementacion(@Param('id') id: number) {
    return this.solicitudService.iniciarImplementacion(id);
  }

  @Get('colaboradores/:repo')
  @Public()
  @ApiOperation({ summary: 'Listar colaboradores de GitHub por repositorio' })
  getColaboradores(@Param('repo') repo: 'backend' | 'frontend') {
    return this.solicitudService.obtenerColaboradoresGithub(repo);
  }

  @Get('commits/:repo/:branch')
  @Public()
  @ApiOperation({ summary: 'Listar commits de una rama de GitHub' })
  async getCommitsFromBranch(
    @Param('repo') repo: 'backend' | 'frontend',
    @Param('branch') branch: string
  ) {
    return this.solicitudService.obtenerCommitsDeRama(repo, branch);
  }
}
