import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { AutoridadesService } from './autoridades.service';
import { CreateAutoridadeDto } from './dto/create-autoridade.dto';
import { UpdateAutoridadeDto } from './dto/update-autoridade.dto';
import { Public } from 'src/guard/decorators/public.decorator';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';

@Controller('autoridades')
@ApiTags('Autoridades')
export class AutoridadesController {
  constructor(private readonly autoridadesService: AutoridadesService) {}

  @Post()
  @ApiBearerAuth('firebase')
  @ApiOperation({ summary: 'Crear una autoridad' })
  create(@Body() createAutoridadeDto: CreateAutoridadeDto) {
    return this.autoridadesService.create(createAutoridadeDto);
  }

  @Get()
  @Public()
  @ApiOperation({ summary: 'Listar autoridades' })
  findAll() {
    return this.autoridadesService.findAll();
  }

 

  @Patch(':id')
  @ApiBearerAuth('firebase')
  @ApiOperation({ summary: 'Actualizar una autoridad' })
  update(@Param('id') id: number, @Body() updateAutoridadeDto: UpdateAutoridadeDto) {
    return this.autoridadesService.update(id, updateAutoridadeDto);
  }

  @Delete(':id')
  @ApiBearerAuth('firebase')
  @ApiOperation({ summary: 'Eliminar una autoridad' })
  remove(@Param('id') id: number) {
    return this.autoridadesService.remove(id);
  }
}
