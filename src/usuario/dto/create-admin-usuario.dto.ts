import { IsEmail, IsIn, IsNotEmpty, IsOptional, IsString, MinLength } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateAdminUsuarioDto {
  @IsString()
  @IsNotEmpty()
  @ApiProperty({ example: 'Maria' })
  nombres: string;

  @IsString()
  @IsNotEmpty()
  @ApiProperty({ example: 'Gomez' })
  apellidos: string;

  @IsEmail()
  @IsNotEmpty()
  @ApiProperty({ example: 'maria@example.com' })
  correo: string;

  @IsOptional()
  @IsString()
  @ApiPropertyOptional({ example: '0999999999' })
  telefono?: string;

  @IsString()
  @MinLength(8)
  @ApiProperty({ example: 'ClaveSegura123', minLength: 8 })
  password: string;

  @IsString()
  @IsIn(['admin2', 'desarrollador'])
  @ApiProperty({ example: 'admin2', enum: ['admin2', 'desarrollador'] })
  rol: string;
}
