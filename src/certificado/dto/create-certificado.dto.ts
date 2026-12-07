import { IsNotEmpty, IsNumber, IsString } from "class-validator";
import { ApiProperty } from "@nestjs/swagger";

export class CreateCertificadoDto {
    @IsNumber()
    @IsNotEmpty()
    @ApiProperty({ example: 1 })
    idEvento: number;
}