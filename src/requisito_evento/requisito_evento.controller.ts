import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { RequisitoEventoService } from './requisito_evento.service';
import { CreateRequisitoEventoDto } from './dto/create-requisito_evento.dto';
import { UpdateRequisitoEventoDto } from './dto/update-requisito_evento.dto';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';

@Controller('requisito-evento')
@ApiTags('Requisitos de Eventos')
@ApiBearerAuth('firebase')
export class RequisitoEventoController {
  constructor(private readonly requisitoEventoService: RequisitoEventoService) {}

  @Post()
  @ApiOperation({ summary: 'Asociar un requisito a un evento' })
  create(@Body() createRequisitoEventoDto: CreateRequisitoEventoDto) {
    return this.requisitoEventoService.create(createRequisitoEventoDto);
  }

  @Get()
  @ApiOperation({ summary: 'Listar relaciones entre requisitos y eventos' })
  findAll() {
    return this.requisitoEventoService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Obtener una relacion requisito-evento' })
  findOne(@Param('id') id: string) {
    return this.requisitoEventoService.findOne(+id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Actualizar una relacion requisito-evento' })
  update(@Param('id') id: string, @Body() updateRequisitoEventoDto: UpdateRequisitoEventoDto) {
    return this.requisitoEventoService.update(+id, updateRequisitoEventoDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Eliminar una relacion requisito-evento' })
  remove(@Param('id') id: string) {
    return this.requisitoEventoService.remove(+id);
  }
}
