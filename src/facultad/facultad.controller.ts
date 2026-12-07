import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { FacultadService } from './facultad.service';
import { CreateFacultadDto } from './dto/create-facultad.dto';
import { Public } from 'src/guard/decorators/public.decorator';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';

@Controller('carreras')
@ApiTags('Facultades')
export class FacultadController {
  constructor(private readonly facultadService: FacultadService) { }
  @Post()
  @ApiBearerAuth('firebase')
  @ApiOperation({ summary: 'Crear una carrera o facultad' })
  create(@Body() createFacultadDto: CreateFacultadDto) {
    return this.facultadService.create(createFacultadDto);
  }
  @Get()
  @Public()
  @ApiOperation({ summary: 'Listar carreras' })
  findAll() {
    return this.facultadService.findAll();
  }
  @Get(':id')
  @ApiBearerAuth('firebase')
  @ApiOperation({ summary: 'Obtener una carrera por identificador' })
  findOne(@Param('id') id: number) {
    return this.facultadService.findOne(id);
  }
}
