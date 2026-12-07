import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { NotaService } from './nota.service';
import { CreateNotaDto } from './dto/create-nota.dto';
import { UpdateNotaDto } from './dto/update-nota.dto';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';

@Controller('nota')
@ApiTags('Notas')
@ApiBearerAuth('firebase')
export class NotaController {
  constructor(private readonly notaService: NotaService) {}

  @Post()
  @ApiOperation({ summary: 'Crear una nota' })
  create(@Body() createNotaDto: CreateNotaDto) {
    return this.notaService.create(createNotaDto);
  }

  @Get()
  @ApiOperation({ summary: 'Listar notas' })
  findAll() {
    return this.notaService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Obtener una nota por identificador' })
  findOne(@Param('id') id: string) {
    return this.notaService.findOne(+id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Actualizar una nota' })
  update(@Param('id') id: string, @Body() updateNotaDto: UpdateNotaDto) {
    return this.notaService.update(+id, updateNotaDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Eliminar una nota' })
  remove(@Param('id') id: string) {
    return this.notaService.remove(+id);
  }
}
