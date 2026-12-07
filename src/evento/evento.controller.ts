import { Controller, Get, Post, Body, Patch, Param, Delete, ParseIntPipe } from '@nestjs/common';
import { EventoService } from './evento.service';
import { CreateEventoDto } from './dto/create-evento.dto';
import { UpdateEventoDto } from './dto/update-evento.dto';
import { Public } from 'src/guard/decorators/public.decorator';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';

@Controller('evento')
@ApiTags('Eventos')
export class EventoController {
  constructor(private readonly eventoService: EventoService) { }

  @Post()
  @ApiBearerAuth('firebase')
  @ApiOperation({ summary: 'Crear un evento' })
  create(@Body() createEventoDto: CreateEventoDto) {
    return this.eventoService.create(createEventoDto);
  }

  @Get()
  @Public()
  @ApiOperation({ summary: 'Listar eventos disponibles' })
  findAll() {
    return this.eventoService.findAll();
  }
  @Get('populares')
  @Public()
  @ApiOperation({ summary: 'Listar eventos populares' })
  findPopulares() {
    return this.eventoService.getEventosPopulares();
  }

  @Get(':id')
  @Public()
  @ApiOperation({ summary: 'Obtener un evento por identificador' })
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.eventoService.findOne(id);
  }

  @Patch(':id')
  @ApiBearerAuth('firebase')
  @ApiOperation({ summary: 'Actualizar un evento' })
  update(@Param('id', ParseIntPipe) id: number, @Body() updateEventoDto: UpdateEventoDto) {
    return this.eventoService.update(id, updateEventoDto);
  }

  @Delete(':id')
  @ApiBearerAuth('firebase')
  @ApiOperation({ summary: 'Eliminar un evento' })
  remove(@Param('id') id: number) {
    return this.eventoService.remove(id);
  }
}
