import { IsNotEmpty, IsString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateContenidoHomeDto {
  @IsNotEmpty()
  @IsString()
  @ApiProperty({ example: 'Titulo principal' })
  titulo: string;
  @IsNotEmpty()
  @IsString()
  @ApiProperty({ example: 'Descripcion del contenido' })
  descripcion: string;
  @IsNotEmpty()
  @IsString()
  @ApiProperty({ example: 'https://example.com/inicio.jpg' })
  url_foto: string;
}
