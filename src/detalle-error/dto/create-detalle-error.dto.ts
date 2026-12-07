import { IsDateString, IsNumber, IsString } from "class-validator";
import { ApiProperty } from "@nestjs/swagger";

export class CreateDetalleErrorDto {
    @IsNumber()
    @ApiProperty({ example: 1 })
    idSolicitud: number;
    @IsString()
    @ApiProperty({ example: 'Pasos usados para reproducir el error' })
    pasosReproduccion: string;
    @IsString()
    @ApiProperty({ example: 'Resultado esperado' })
    resultadoEsperado: string;
    @IsString()
    @ApiProperty({ example: 'Resultado observado' })
    resultadoObservado: string;
    @IsDateString()
    @ApiProperty({ type: String, format: 'date-time', example: '2026-12-10T10:00:00.000Z' })
    fechaIncidente: Date;
    @IsString()
    @ApiProperty({ example: 'Frecuente' })
    frecuenciaError: string;
    @IsString()
    @ApiProperty({ example: 'Message de error' })
    mensajeError: string;
    @IsString()
    @ApiProperty({ example: 'Chrome 142 / Windows 11' })
    sistemaNavegador: string;
    @IsString()
    @ApiProperty({ example: 'https://example.com/error' })
    urlError: string;
    @IsString()
    @ApiProperty({ example: 'Actualizar la pagina' })
    workaround: string;
}
