import { IsNotEmpty, IsNumber, IsOptional, IsString } from "class-validator"
import { ApiProperty, ApiPropertyOptional } from "@nestjs/swagger";

export class CreateInscripcionDto {
    @IsNumber()
    @IsNotEmpty()
    @ApiProperty({ example: 1 })
    evento: number
    @IsString()
    @IsOptional()
    @ApiPropertyOptional({ example: 'https://example.com/comprobante.pdf' })
    urlComprobantePago: string;
    @IsString()
    @IsOptional()
    @ApiPropertyOptional({ example: 'https://example.com/cedula.pdf' })
    urlCedulaPapeletaV: string;
    @IsString()
    @IsOptional()
    @ApiPropertyOptional({ example: 'https://example.com/carta.pdf' })
    cartaMotivacion: string;
}