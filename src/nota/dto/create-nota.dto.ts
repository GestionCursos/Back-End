import { ApiProperty } from '@nestjs/swagger';
import { IsNumber } from 'class-validator';

export class CreateNotaDto {
  @IsNumber()
  @ApiProperty({ example: 90 })
  nota: number;

  @IsNumber()
  @ApiProperty({ example: 1 })
  idInscripcion: number;
}
