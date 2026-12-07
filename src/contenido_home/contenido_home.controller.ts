import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
} from '@nestjs/common';
import { ContenidoHomeService } from './contenido_home.service';
import { CreateContenidoHomeDto } from './dto/create-contenido_home.dto';
import { UpdateContenidoHomeDto } from './dto/update-contenido_home.dto';
import { Public } from 'src/guard/decorators/public.decorator';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';

@Controller('contenido-home')
@ApiTags('Contenido Home')
export class ContenidoHomeController {
  constructor(private readonly contenidoHomeService: ContenidoHomeService) {}

  @Post()
  @ApiBearerAuth('firebase')
  @ApiOperation({ summary: 'Crear contenido para la pagina de inicio' })
  create(@Body() createContenidoHomeDto: CreateContenidoHomeDto) {
    return this.contenidoHomeService.create(createContenidoHomeDto);
  }

  @Public()
  @Get()
  @ApiOperation({ summary: 'Listar el contenido de la pagina de inicio' })
  findAll() {
    return this.contenidoHomeService.findAll();
  }

  @Patch(':id')
  @ApiBearerAuth('firebase')
  @ApiOperation({ summary: 'Actualizar contenido de la pagina de inicio' })
  update(
    @Param('id') id: number,
    @Body() updateContenidoHomeDto: UpdateContenidoHomeDto,
  ) {
    return this.contenidoHomeService.update(id, updateContenidoHomeDto);
  }
}
