import { Controller, Get, Post, Body, Patch, Param, Delete, Request, ParseIntPipe } from '@nestjs/common';
import { InscripcionService } from './inscripcion.service';
import { CreateInscripcionDto } from './dto/create-inscripcion.dto';
import { UpdateInscripcionDto } from './dto/update-inscripcion.dto';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';

@Controller('inscripcion')
@ApiTags('Inscripciones')
@ApiBearerAuth('firebase')
export class InscripcionController {
  constructor(private readonly inscripcionService: InscripcionService) {}

  @Post()
  @ApiOperation({ summary: 'Crear una inscripcion al evento autenticado' })
  create(@Body() createInscripcionDto: CreateInscripcionDto, @Request() req) {
    return this.inscripcionService.create(createInscripcionDto, req.userUid);
  }

  @Get('/inscrito/:id')
  @ApiOperation({ summary: 'Comprobar si el usuario esta inscrito en un evento' })
  estaInscrito(@Param('id', ParseIntPipe) id_evento: number, @Request() req) {
    return this.inscripcionService.validarInscripcion(req.userUid, id_evento);
  }
  @Get(':id')
  @ApiOperation({ summary: 'Obtener una inscripcion por identificador' })
  findOne(@Param('id') id: string) {
    return this.inscripcionService.findOne(+id);
  }
  @Patch('aprobar/:id')
  @ApiOperation({ summary: 'Aprobar o rechazar una inscripcion' })
  actualizarEstado(@Param('id',ParseIntPipe) id:number,@Body() updateInscripcionDto:UpdateInscripcionDto){
    return this.inscripcionService.actualizar(id,updateInscripcionDto);
  }
}
