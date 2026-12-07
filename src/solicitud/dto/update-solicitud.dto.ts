import { PartialType } from '@nestjs/mapped-types';
import { CreateSolicitudDto } from './create-solicitud.dto';
import { IsString, IsOptional } from 'class-validator';
import { ApiPropertyOptional } from '@nestjs/swagger';

export class UpdateSolicitudDto  {
    @IsString()
    @IsOptional()
    @ApiPropertyOptional({ example: 'Aprobado' })
    estado?: string;
    @IsString()
    @IsOptional()
    @ApiPropertyOptional({ example: 'Descripcion actualizada' })
    descripcion?: string;
    @IsString()
    @IsOptional()
    @ApiPropertyOptional({ example: 'usuario-github' })
    colaboradorGithub?: string;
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
    @ApiPropertyOptional({ example: 'develop' })
    ramaFrontend?: string;
    @IsString()
    @IsOptional()
    @ApiPropertyOptional({ example: 'Correccion' })
    tipoCambio?: string;
    @IsString()
    @IsOptional()
    @ApiPropertyOptional({ example: 'Mejora adicional' })
    otroTipo?: string;
}
