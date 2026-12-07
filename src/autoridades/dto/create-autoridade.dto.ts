import { IsBoolean, IsNotEmpty, IsNumber, IsString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
export class CreateAutoridadeDto {
@IsNotEmpty()
@IsString()
@ApiProperty({ example: 'Maria Perez' })
nombre: string;
@IsNotEmpty()
@IsString()
@ApiProperty({ example: 'Decana' })
cargo: string;
@IsNotEmpty()
@IsString()
@ApiProperty({ example: 'Descripcion de la autoridad' })
descripcion: string;
@IsNotEmpty()
@IsString()
@ApiProperty({ example: 'https://example.com/autoridad.jpg' })
foto_url: string;
@IsNotEmpty()
@IsNumber()
@ApiProperty({ example: 1 })
orden: number;
@IsNotEmpty()
@IsBoolean()
@ApiProperty({ example: true })
visible: boolean;



}
