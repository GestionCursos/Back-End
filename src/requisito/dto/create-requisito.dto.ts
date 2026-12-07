import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString } from 'class-validator';

export class CreateRequisitoDto {
  @IsString()
  @IsNotEmpty()
  @ApiProperty({ example: 'Cedula de identidad' })
  nombre: string;

  @IsString()
  @IsNotEmpty()
  @ApiProperty({ example: 'Documento requerido para inscribirse' })
  descripcion: string;
}
