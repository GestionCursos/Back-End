// src/registro-aprobacion/registro-aprobacion.controller.ts
import { Controller, Post, Body, Get, Request } from '@nestjs/common';
import { RegistroAprobacionService } from './registro-aprobacion.service';
import { CreateRegistroDto } from './dto/create-registro-aprobacion.dto';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';

@Controller('registro-aprobacion')
@ApiTags('Registro de Aprobacion')
@ApiBearerAuth('firebase')
export class RegistroAprobacionController {
  constructor(private readonly registroService: RegistroAprobacionService) { }

  @Post()
  @ApiOperation({ summary: 'Registrar una aprobacion o rechazo' })
  async registrar(@Request() req,@Body() createRegistroDto: CreateRegistroDto) {
    return this.registroService.registrarDecision(createRegistroDto,req.userUid);
  }
  @Get()
  @ApiOperation({ summary: 'Generar el reporte de aprobaciones' })
  async generarReporte() {
    return this.registroService.generarReporte();
  }
}
