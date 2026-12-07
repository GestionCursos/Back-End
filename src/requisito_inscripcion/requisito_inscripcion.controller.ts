import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { RequisitoInscripcionService } from './requisito_inscripcion.service';
import { CreateRequisitoInscripcionDto } from './dto/create-requisito_inscripcion.dto';
import { UpdateRequisitoInscripcionDto } from './dto/update-requisito_inscripcion.dto';
import { Public } from 'src/guard/decorators/public.decorator';
import { ApiOperation, ApiTags } from '@nestjs/swagger';

@Controller('requisito-inscripcion')
@ApiTags('Requisitos de Inscripcion')
export class RequisitoInscripcionController {
  constructor(private readonly requisitoInscripcionService: RequisitoInscripcionService) {}

  @Get('test-queries')
  @Public()
  @ApiOperation({ summary: 'Ejecutar y mostrar consultas de prueba de requisitos de inscripcion' })
  async testQueries() {
    return this.requisitoInscripcionService.printQueryResults();
}
}