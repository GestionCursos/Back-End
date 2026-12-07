import { IsNotEmpty, IsString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class UpdateInscripcionDto {
    @IsString()
    @IsNotEmpty()
    @ApiProperty({ example: 'Aprobado', enum: ['Pendiente', 'Aprobado', 'Rechazado'] })
    estado: string;
}

