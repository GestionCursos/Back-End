import { PartialType } from '@nestjs/mapped-types';
import { CreateContenidoHomeDto } from './create-contenido_home.dto';
import { IsNumber } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class UpdateContenidoHomeDto extends PartialType(CreateContenidoHomeDto) {
    @IsNumber()
    @ApiProperty({ example: 1 })
    id_contenido: number;
    
}
