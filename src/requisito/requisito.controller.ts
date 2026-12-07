import { Controller, Get } from '@nestjs/common';
import { RequisitoService } from './requisito.service';
import { Public } from 'src/guard/decorators/public.decorator';
import { ApiOperation, ApiTags } from '@nestjs/swagger';

@Controller('requisito')
@ApiTags('Requisitos')
export class RequisitoController {
  constructor(private readonly requisitoService: RequisitoService) { }



  @Get()
  @Public()
  @ApiOperation({ summary: 'Listar requisitos disponibles' })
  findAll() {
    return this.requisitoService.findAll();
  }

}