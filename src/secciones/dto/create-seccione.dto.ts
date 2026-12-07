import { IsNotEmpty, IsString, IsNumber, IsBoolean } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
export class CreateSeccioneDto {
  @IsNotEmpty()
  @IsString()
  @ApiProperty({ example: 'Ingenieria' })
  nombre: string;
  @IsNotEmpty()
  @IsString()
  @ApiProperty({ example: 'Seccion de ingenieria' })
  descripcion: string;
  @IsNotEmpty()
  @IsString()
  @ApiProperty({ example: 'https://example.com/icono.svg' })
  icono_url: string;

  
}
