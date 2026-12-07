import { ArrayNotEmpty, IsArray, IsBoolean, IsDateString, IsNotEmpty, IsNumber, IsOptional, IsString, Min } from "class-validator";
import { ApiProperty, ApiPropertyOptional } from "@nestjs/swagger";

export class CreateEventoDto {
    @IsString()
    @IsNotEmpty()
    @ApiProperty({ example: 'Curso de NestJS' })
    nombre: string;
    @IsString()
    @IsNotEmpty()
    @ApiProperty({ example: 'curso' })
    tipoEvento: string;
    @IsDateString()
    @IsNotEmpty()
    @ApiProperty({ type: String, format: 'date-time', example: '2026-12-10T08:00:00.000Z' })
    fechaInicio: Date;
    @IsDateString()
    @IsNotEmpty()
    @ApiProperty({ type: String, format: 'date-time', example: '2026-12-10T12:00:00.000Z' })
    fechaFin: Date;
    @IsString()
    @IsNotEmpty()
    @ApiProperty({ example: 'presencial', enum: ['presencial', 'virtual', 'hibrida'] })
    modalidad: string;
    @IsNumber()
    @Min(0)
    @IsNotEmpty()
    @ApiProperty({ example: 25, minimum: 0 })
    costo: number;
    @IsString()
    @IsNotEmpty()
    @ApiProperty({ example: 'Tecnologia' })
    categoria: string;
    @IsNumber()
    @IsNotEmpty()
    @ApiProperty({ example: 20 })
    numeroHoras: number;
    @IsOptional()
    @IsNumber()
    @ApiPropertyOptional({ example: 70 })
    notaAprovacion: number;
    @IsNumber()
    @IsOptional()
    @ApiPropertyOptional({ example: 1, enum: [0, 1] })
    requiereAsistencia: number;
    @IsString()
    @IsNotEmpty()
    @ApiProperty({ example: 'https://example.com/evento.jpg' })
    urlFoto: string;
    @IsBoolean()
    @IsNotEmpty()
    @ApiProperty({ example: true })
    visible: boolean;
    @IsString()
    @IsNotEmpty()
    @ApiProperty({ example: 'Descripcion del evento' })
    descripcion: string;
    @IsNumber()
    @IsNotEmpty()
    @ApiProperty({ example: 1 })
    idOrganizador: number;
    @IsNumber()
    @IsNotEmpty()
    @Min(1)
    @ApiProperty({ example: 1, minimum: 1 })
    idSeccion: number
    @IsOptional()
    @IsArray()
    @ArrayNotEmpty()
    @IsNumber({}, { each: true })
    @ApiPropertyOptional({ type: [Number], example: [1, 2] })
    facultades: number[];
    @IsOptional()
    @IsArray()
    @ArrayNotEmpty()
    @IsNumber({}, { each: true })
    @ApiPropertyOptional({ type: [Number], example: [1, 2] })
    requisitos: number[];
}
