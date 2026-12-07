import {
    IsString,
    IsNumber,
    IsUUID,
    IsIn,
    IsNotEmpty,
} from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateRegistroDto {
    @IsNumber()
    @ApiProperty({ example: 1 })
    idSolicitud: number;

    @IsIn(['Aprobado', 'Rechazado'])
    @ApiProperty({ enum: ['Aprobado', 'Rechazado'], example: 'Aprobado' })
    estado: 'Aprobado' | 'Rechazado';

    @IsString()
    @IsNotEmpty()
    @ApiProperty({ example: 'Solicitud aprobada despues de revision' })
    justificacion: string;
}
