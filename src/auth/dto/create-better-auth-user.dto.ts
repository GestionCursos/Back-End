import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsString, MinLength } from 'class-validator';

export class CreateBetterAuthUserDto {
  @ApiProperty({
    example: 'persona@example.com',
    description: 'Correo electronico usado para iniciar sesion',
  })
  @IsString()
  @IsEmail()
  email: string;

  @ApiProperty({
    example: 'ClaveSegura123',
    minLength: 8,
  })
  @IsString()
  @MinLength(8)
  password: string;
}
