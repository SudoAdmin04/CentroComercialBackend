import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { roles, usuarios, pantallas, permisos } from '../seed/data/inicio';
import { RolesService } from './../roles/roles.service';
import { PantallasService } from './../pantallas/pantallas.service';
import { PermisosService } from './../permisos/permisos.service';
import { UsuarioService } from '../usuario/usuario.service';
import { Rol } from '../roles/entities/role.entity';
import { Usuario } from '../usuario/entity/usuario.entity';
import { Pantalla } from '../pantallas/entities/pantalla.entity';
import { Permiso } from '../permisos/entities/permiso.entity';

@Injectable()
export class SeedService {
  constructor(
    private readonly rolesService: RolesService,
    private readonly pantallasService: PantallasService,
    private readonly permisosService: PermisosService,
    private readonly usuariosService: UsuarioService,

    @InjectRepository(Rol)
    private readonly rolRepository: Repository<Rol>,

    @InjectRepository(Usuario)
    private readonly usuarioRepository: Repository<Usuario>,

    @InjectRepository(Pantalla)
    private readonly pantallaRepository: Repository<Pantalla>,

    @InjectRepository(Permiso)
    private readonly permisoRepository: Repository<Permiso>,
  ) {}

  async executeSeed() {
    await this.insertSeed();
    return `Semilla Creada`;
  }

  private async insertSeed() {
    console.log('--- Limpiando Base de Datos y Reiniciando Secuencias ---');
    await this.rolRepository.manager.query(
      'TRUNCATE TABLE permisos, perfil, usuarios, pantallas, roles RESTART IDENTITY CASCADE;',
    );

    const rolesData = roles;
    const pantallasData = pantallas;

    console.log('--- Insertando Roles ---');
    const roleIdMap: Record<number, number> = {};
    for (let i = 0; i < rolesData.length; i++) {
      const rol = rolesData[i];
      console.log('Creando rol:', rol.descripcion);
      const dbRol = await this.rolesService.crear(rol);
      roleIdMap[i + 1] = dbRol.id;
    }

    console.log('--- Insertando Pantallas ---');
    const pantallaIdMap: Record<number, number> = {};
    for (let i = 0; i < pantallasData.length; i++) {
      const pantalla = pantallasData[i];
      console.log('Creando pantalla:', pantalla.nombre);
      const pantallaToCreate = {
        ...pantalla,
        padreId: pantalla.padreId
          ? pantallaIdMap[pantalla.padreId] || pantalla.padreId
          : undefined,
      };
      const dbPantalla = await this.pantallasService.crear(pantallaToCreate as any);
      pantallaIdMap[i + 1] = dbPantalla.id;
    }

    console.log('--- Insertando Usuarios ---');
    for (const usuario of usuarios) {
      const actualRolId = roleIdMap[usuario.rolId] || usuario.rolId;
      const usuarioToCreate = {
        ...usuario,
        rolId: actualRolId,
      };

      console.log('Creando usuario:', usuario.nombreUsuario);
      await this.usuariosService.createUser(usuarioToCreate);
    }

    console.log('--- Insertando Permisos ---');
    const translatedPermisos = permisos.map((permisoItem) => ({
      ...permisoItem,
      rolId: roleIdMap[permisoItem.rolId] || permisoItem.rolId,
      pantallas: permisoItem.pantallas.map((p) => ({
        ...p,
        pantallaId: pantallaIdMap[p.pantallaId] || p.pantallaId,
      })),
    }));
    await this.permisosService.crearPermisosFullSeed(translatedPermisos);
  }
}
