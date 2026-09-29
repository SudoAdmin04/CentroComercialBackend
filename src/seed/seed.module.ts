import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { SeedService } from './seed.service';
import { SeedController } from './seed.controller';
import { PantallasModule } from './../pantallas/pantallas.module';
import { PermisosModule } from './../permisos/permisos.module';
import { RolesModule } from './../roles/roles.module';
import { UsuarioModule } from '../usuario/usuario.module';
import { PlazasModule } from '../plazas/plazas.module';
import { LocalModule } from '../local/local.module';
import { Rol } from '../roles/entities/role.entity';
import { Usuario } from '../usuario/entity/usuario.entity';
import { Pantalla } from '../pantallas/entities/pantalla.entity';
import { Permiso } from '../permisos/entities/permiso.entity';
import { LocalAdjunto } from '../local/entity/local-adjuntos.entity';
import { Contrato } from '../contrato/entity/contrato.entity';

@Module({
  controllers: [SeedController],
  providers: [SeedService],
  imports: [
    TypeOrmModule.forFeature([
      Rol,
      Usuario,
      Pantalla,
      Permiso,
      LocalAdjunto,
      Contrato,
    ]),
    PantallasModule,
    PermisosModule,
    RolesModule,
    UsuarioModule,
    PlazasModule,
    LocalModule,
  ],
})
export class SeedModule {}
