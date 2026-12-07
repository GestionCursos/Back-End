import { IsString } from "class-validator";
import { ApiProperty } from "@nestjs/swagger";

export class CreateFacultadDto {
    @IsString()
    @ApiProperty({ example: 'Ingenieria en Sistemas' })
    nombre: string;
}
