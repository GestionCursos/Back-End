import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { OrganizadorService } from './organizador.service';
import { CreateOrganizadorDto } from './dto/create-organizador.dto';
import { UpdateOrganizadorDto } from './dto/update-organizador.dto';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';

@Controller('organizador')
@ApiTags('Organizadores')
@ApiBearerAuth('firebase')
export class OrganizadorController {
  constructor(private readonly organizadorService: OrganizadorService) {}

  @Post()
  @ApiOperation({ summary: 'Crear un organizador' })
  create(@Body() createOrganizadorDto: CreateOrganizadorDto) {
    return this.organizadorService.create(createOrganizadorDto);
  }

  @Get()
  @ApiOperation({ summary: 'Listar organizadores' })
  findAll() {
    return this.organizadorService.findAll();
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Actualizar un organizador' })
  update(@Param('id') id: string, @Body() updateOrganizadorDto: UpdateOrganizadorDto) {
    return this.organizadorService.update(+id, updateOrganizadorDto);
  }

}
