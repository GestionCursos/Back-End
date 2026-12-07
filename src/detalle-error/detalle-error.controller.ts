import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { DetalleErrorService } from './detalle-error.service';
import { CreateDetalleErrorDto } from './dto/create-detalle-error.dto';
import { UpdateDetalleErrorDto } from './dto/update-detalle-error.dto';
import { Public } from 'src/guard/decorators/public.decorator';
import { ApiCookieAuth, ApiOperation, ApiTags } from '@nestjs/swagger';

@Controller('detalle-error')
@ApiTags('Detalle de Error')
export class DetalleErrorController {
  constructor(private readonly detalleErrorService: DetalleErrorService) {}

  @Post()
  @Public()
  @ApiOperation({ summary: 'Crear un registro de error' })
  create(@Body() createDetalleErrorDto: CreateDetalleErrorDto) {
    return this.detalleErrorService.create(createDetalleErrorDto);
  }

  @Get()
  @ApiCookieAuth('session')
  @ApiOperation({ summary: 'Listar registros de errores' })
  findAll() {
    return this.detalleErrorService.findAll();
  }

  @Get(':id')
  @ApiCookieAuth('session')
  @ApiOperation({ summary: 'Obtener un registro de error por identificador' })
  findOne(@Param('id') id: number) {
    return this.detalleErrorService.findOne(id);
  }

}
