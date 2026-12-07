import { Controller, Get } from '@nestjs/common';
import { EstadisticasItilService } from './estadisticas-itil.service';
import { Public } from 'src/guard/decorators/public.decorator';
import { ApiOperation, ApiTags } from '@nestjs/swagger';

@Controller('estadisticas-itil')
@ApiTags('Estadisticas ITIL')
export class EstadisticasItilController {
  constructor(private readonly estadisticasItilService: EstadisticasItilService) { }


  @Get()
  @Public()
  @ApiOperation({ summary: 'Obtener desarrolladores y sus estadisticas' })
  obtenerDesarrolladores() {
    return this.estadisticasItilService.obtenerDesarrolladores();
  }
  @Get('cambios-recientes')
  @Public()
  @ApiOperation({ summary: 'Obtener cambios recientes en GitHub' })
  getCambiosRecientes() {
    return this.estadisticasItilService.obtenerCambiosRecientes();
  }

  @Get('estados')
  @Public()
  @ApiOperation({ summary: 'Obtener estadisticas por estado de cambio' })
  getEstados() {
    return this.estadisticasItilService.obtenerEstadisticasEstadoCambio();
  }

  @Get('datosEvolucion')
  @Public()
  @ApiOperation({ summary: 'Obtener datos de evolucion' })
  getEvolucion() {
    return this.estadisticasItilService.obtenerDatosEvolucion();
  }
  @Get('tiposCambio')
  @Public()
  @ApiOperation({ summary: 'Obtener estadisticas por tipo de cambio' })
  getTipoCambio() {
    return this.estadisticasItilService.obtenerTiposCambios();
  }

  @Get('branch-stats')
  @Public()
  @ApiOperation({ summary: 'Obtener estadisticas de auditoria por rama' })
  getBranchStatistics() {
    return this.estadisticasItilService.obtenerDatosAuditoria();
  }
}
