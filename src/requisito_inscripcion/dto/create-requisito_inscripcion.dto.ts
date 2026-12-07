import { IsNumber, IsString } from "class-validator";
import { ApiProperty } from "@nestjs/swagger";

export class CreateRequisitoInscripcionDto {
    @IsNumber()
    @ApiProperty({ example: 1 })
    inscripcion: number;
    @IsNumber()
    @ApiProperty({ example: 1 })
    requisito: number;
    @IsString()
    @ApiProperty({ example: 'https://example.com/requisito.pdf' })
    urlRequisito: string;
}
