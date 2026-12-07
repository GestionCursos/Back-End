import { IsNumber, IsOptional } from "class-validator";
import { ApiProperty, ApiPropertyOptional } from "@nestjs/swagger";

export class CreateAsistenciaDto {
    @IsOptional()
    @IsNumber()
    @ApiPropertyOptional({ example: 100 })
    nota: number;
    @IsOptional()
    @IsNumber()
    @ApiPropertyOptional({ example: 1, enum: [0, 1] })
    asistencia: number;
    @IsNumber()
    @ApiProperty({ example: 1 })
    idInscripcion: number;
}
