import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
} from '@nestjs/common';
import { SeccionesService } from './secciones.service';
import { CreateSeccioneDto } from './dto/create-seccione.dto';
import { UpdateSeccioneDto } from './dto/update-seccione.dto';
import { Public } from 'src/guard/decorators/public.decorator';
import { ApiCookieAuth, ApiOperation, ApiTags } from '@nestjs/swagger';

@Controller('secciones')
@ApiTags('Secciones')
export class SeccionesController {
  constructor(private readonly seccionesService: SeccionesService) {}

  @Post()
  @ApiCookieAuth('session')
  @ApiOperation({ summary: 'Crear una seccion' })
  create(@Body() createSeccioneDto: CreateSeccioneDto) {
    return this.seccionesService.create(createSeccioneDto);
  }

  @Get()
  @Public()
  @ApiOperation({ summary: 'Listar secciones' })
  findAll() {
    return this.seccionesService.findAll();
  }

  @Get('/data')
  @Public()
  @ApiOperation({ summary: 'Listar secciones disponibles para crear eventos' })
  findAllSecciones(){
    return this.seccionesService.findAllCreateEvento();
  }

  @Patch(':id')
  @ApiCookieAuth('session')
  @ApiOperation({ summary: 'Actualizar una seccion' })
  update(
    @Param('id') id: number,
    @Body() updateSeccioneDto: UpdateSeccioneDto,
  ) {
    return this.seccionesService.update(id, updateSeccioneDto);
  }

  @Delete(':id')
  @ApiCookieAuth('session')
  @ApiOperation({ summary: 'Eliminar una seccion' })
  remove(@Param('id') id: number) {
    return this.seccionesService.remove(id);
  }
}
