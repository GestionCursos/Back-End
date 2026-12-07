import { Controller, Get, Param, ParseIntPipe } from '@nestjs/common';
import { EventoService } from './evento.service';
import { Public } from 'src/guard/decorators/public.decorator';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';

@Controller('reporte')
@ApiTags('Reportes')
export class ReporteController {
  constructor(private readonly eventoService: EventoService) { }
  @Get('recientes')
  @Public()
  @ApiOperation({ summary: 'Obtener eventos recientes' })
  getEventosRecientes() {
    return this.eventoService.obtenerRecientes();
  }
  @Get(':id')
  @ApiBearerAuth('firebase')
  @ApiOperation({ summary: 'Obtener el reporte de un curso' })
  obtenerReporteCurso(@Param('id',ParseIntPipe) id: number) {
    return this.eventoService.reporteCurso(id);
  }
  @Get('organizador/:id')
  @ApiBearerAuth('firebase')
  @ApiOperation({ summary: 'Obtener el reporte de un organizador' })
  obtenerReportePorOrganizador(@Param('id',ParseIntPipe) id: number) {
    return this.eventoService.reporteOrganizador(id);
  }
  @Get()
  @ApiBearerAuth('firebase')
  @ApiOperation({ summary: 'Obtener eventos disponibles para reportes' })
  obtenerEventosDisponibles(){
    return this.eventoService.findAllReportes();
  }
}
