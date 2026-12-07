import { IsNotEmpty, IsOptional, IsString } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateUsuarioDto {

  @IsString()
  @IsNotEmpty()
  @ApiProperty({ example: 'Juan', description: 'Nombres del usuario' })
  nombres: string;

  @IsString()
  @IsNotEmpty()
  @ApiProperty({ example: 'Perez', description: 'Apellidos del usuario' })
  apellidos: string;

  @IsString()
  @IsNotEmpty()
  @ApiProperty({ example: 'juan@example.com', description: 'Correo electronico' })
  correo: string;

  @IsString()
  @IsNotEmpty()
  @ApiProperty({ example: '0999999999', description: 'Telefono de contacto' })
  telefono: string;

  @IsString()
  @IsNotEmpty()
  @ApiProperty({ example: 'Ciudad, direccion principal', description: 'Direccion del usuario' })
  direccion: string;

  @IsString()
  @IsNotEmpty()
  @ApiProperty({ example: 'estudiante', enum: ['estudiante', 'admin', 'desarrollador'], description: 'Rol del usuario' })
  rol: string;

  @IsOptional()
  @IsString()
  @IsNotEmpty()
  @ApiPropertyOptional({ example: '1', description: 'Identificador de carrera' })
  carrera: string;

  @IsString()
  @IsNotEmpty()
  @ApiProperty({ example: 'activo', description: 'Estado del usuario' })
  estado: string;

  @IsString()
  @IsNotEmpty()
  @ApiProperty({ example: 'https://example.com/foto.jpg', description: 'URL de la foto de perfil' })
  url_foto: string;
}
