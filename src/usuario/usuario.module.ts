import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UsuarioService } from './usuario.service';
import { UsuarioController } from './usuario.controller';
import { RolesModule } from 'src/roles/roles.module';
import { UploadsModule } from 'src/uploads/uploads.module';
import { Usuario, Perfil } from './entity';
import usuariosConfig from './config/usuarios.config';
import { ConfigModule } from '@nestjs/config';

@Module({
  imports: [
    TypeOrmModule.forFeature([Usuario, Perfil]),
    RolesModule,
    UploadsModule,
    ConfigModule.forFeature(usuariosConfig),
  ],
  controllers: [UsuarioController],
  providers: [UsuarioService],
  exports: [UsuarioService],
})
export class UsuarioModule {}
