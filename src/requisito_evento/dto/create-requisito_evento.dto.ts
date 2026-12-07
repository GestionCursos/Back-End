import { ApiProperty } from '@nestjs/swagger';
import { IsNumber } from 'class-validator';

export class CreateRequisitoEventoDto {
  @IsNumber()
  @ApiProperty({ example: 1 })
  idEvento: number;

  @IsNumber()
  @ApiProperty({ example: 1 })
  idRequisito: number;
}
