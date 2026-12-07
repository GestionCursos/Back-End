import { IsString, IsOptional, IsNumber, IsBoolean, IsDateString, Min } from 'class-validator';
import { ApiPropertyOptional } from '@nestjs/swagger';

export class UpdateEventoDto {
    @IsOptional()
    @IsString()
    @ApiPropertyOptional({ example: 'Curso actualizado' })
    nombre?: string;

    @IsOptional()
    @IsString()
    @ApiPropertyOptional({ example: 'curso' })
    tipoEvento?: string;

    @IsOptional()
    @IsDateString()
    @ApiPropertyOptional({ type: String, format: 'date-time', example: '2026-12-10T08:00:00.000Z' })
    fechaInicio?: Date;

    @IsOptional()
    @IsDateString()
    @ApiPropertyOptional({ type: String, format: 'date-time', example: '2026-12-10T12:00:00.000Z' })
    fechaFin?: Date;

    @IsOptional()
    @IsString()
    @ApiPropertyOptional({ example: 'virtual', enum: ['presencial', 'virtual', 'hibrida'] })
    modalidad?: string;

    @IsOptional()
    @IsNumber()
    @Min(0)
    @ApiPropertyOptional({ example: 20, minimum: 0 })
    costo?: number;

    @IsOptional()
    @IsString()
    @ApiPropertyOptional({ example: 'Tecnologia' })
    categoria?: string;

    @IsOptional()
    @IsNumber()
    @ApiPropertyOptional({ example: 30 })
    numeroHoras?: number;

    @IsOptional()
    @IsNumber()
    @ApiPropertyOptional({ example: 70 })
    notaAprovacion?: number;

    @IsOptional()
    @IsNumber()
    @ApiPropertyOptional({ example: 1, enum: [0, 1] })
    requiereAsistencia?: number;

    @IsOptional()
    @IsString()
    @ApiPropertyOptional({ example: 'https://example.com/evento.jpg' })
    urlFoto?: string;

    @IsOptional()
    @IsBoolean()
    @ApiPropertyOptional({ example: true })
    visible?: boolean;

    @IsOptional()
    @IsString()
    @ApiPropertyOptional({ example: 'Descripcion actualizada' })
    descripcion?: string;

    @IsOptional()
    @IsNumber()
    @ApiPropertyOptional({ example: 1 })
    idOrganizador?: number;

    @IsOptional()
    @IsNumber()
    @Min(1)
    @ApiPropertyOptional({ example: 1, minimum: 1 })
    idSeccion?: number;

    @IsOptional()
    @IsNumber({}, { each: true })
    @ApiPropertyOptional({ type: [Number], example: [1, 2] })
    facultades?: number[];

    @IsOptional()
    @IsNumber({}, { each: true })
    @ApiPropertyOptional({ type: [Number], example: [1, 2] })
    requisitos?: number[];
}
