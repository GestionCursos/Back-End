import { IsString, IsOptional } from "class-validator";
import { ApiProperty, ApiPropertyOptional } from "@nestjs/swagger";

export class CreateSolicitudDto {
  @IsString()
  @IsOptional() // <-- Permitir idUser vacío para anónimos
  @ApiPropertyOptional({ example: 'uid-firebase-del-usuario' })
  idUser?: string;
  @IsString()
  @ApiProperty({ example: 'Backend' })
  apartado: string;
  @IsString()
  @ApiProperty({ example: 'Correccion' })
  tipoCambio: string;
  @IsString()
  @IsOptional()
  @ApiPropertyOptional({ example: 'Mejora de rendimiento' })
  otroTipo?: string;
  @IsString()
  @ApiProperty({ example: 'Descripcion del cambio solicitado' })
  descripcion: string;
  @IsString()
  @ApiProperty({ example: 'Justificacion del cambio' })
  justificacion: string;
  @IsString()
  @ApiProperty({ example: 'alta', enum: ['baja', 'media', 'alta'] })
  urgencia: string;
  @IsString()
  @ApiProperty({ example: 'https://example.com/documento.pdf' })
  archivo: string;
  @IsString()
  @IsOptional()
  @ApiPropertyOptional({ example: 'usuario-github' })
  colaboradorGithubBackend?: string;
  @IsString()
  @IsOptional()
  @ApiPropertyOptional({ example: 'usuario-github' })
  colaboradorGithubFrontend?: string;
  @IsString()
  @IsOptional()
  @ApiPropertyOptional({ example: 'main' })
  ramaBackend?: string;
  @IsString()
  @IsOptional()
  @ApiPropertyOptional({ example: 'main' })
  ramaFrontend?: string;
}
