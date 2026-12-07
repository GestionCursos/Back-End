import { Module } from '@nestjs/common';
import { UsuarioService } from './usuario.service';
import { UsuarioController } from './usuario.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Usuario } from './entities/usuario.entity';
import { FacultadModule } from 'src/facultad/facultad.module';
import { userAdminController } from './admin.controller';
import { BetterAuthUser } from 'src/auth/entities/better-auth-user.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Usuario, BetterAuthUser]),FacultadModule],
  controllers: [UsuarioController,userAdminController],
  providers: [UsuarioService],
  exports:[UsuarioService]
})
export class UsuarioModule {}