import { IsNotEmpty, IsString } from "class-validator";
import { ApiProperty } from "@nestjs/swagger";

export class CreateOrganizadorDto {
    @IsNotEmpty()
    @IsString()
    @ApiProperty({ example: 'Equipo GestionCursos' })
    nombre: string;
    @IsNotEmpty()
    @IsString()
    @ApiProperty({ example: 'Universidad' })
    institucion: string;
    @IsString()
    @IsNotEmpty()
    @ApiProperty({ example: 'organizador@example.com' })
    correo: string;
}
