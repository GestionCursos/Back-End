import { IsNotEmpty, IsString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class UpdateOrganizadorDto {
    @IsNotEmpty()
    @IsString()
    @ApiProperty({ example: 'Organizador actualizado' })
    nombre: string;
}
