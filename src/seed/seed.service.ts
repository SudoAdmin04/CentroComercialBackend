import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import {
  roles,
  usuarios,
  pantallas,
  permisos,
  plazas,
  locales,
  localesAdjuntos,
  contratos,
} from '../seed/data/inicio';
import { RolesService } from './../roles/roles.service';
import { PantallasService } from './../pantallas/pantallas.service';
import { PermisosService } from './../permisos/permisos.service';
import { UsuarioService } from '../usuario/usuario.service';
import { PlazasService } from '../plazas/plazas.service';
import { LocalService } from '../local/local.service';
import { Rol } from '../roles/entities/role.entity';
import { Usuario } from '../usuario/entity/usuario.entity';
import { Pantalla } from '../pantallas/entities/pantalla.entity';
import { Permiso } from '../permisos/entities/permiso.entity';
import { LocalAdjunto } from '../local/entity/local-adjuntos.entity';
import { Contrato } from '../contrato/entity/contrato.entity';

@Injectable()
export class SeedService {
  constructor(
    private readonly rolesService: RolesService,
    private readonly pantallasService: PantallasService,
    private readonly permisosService: PermisosService,
    private readonly usuariosService: UsuarioService,
    private readonly plazasService: PlazasService,
    private readonly localesService: LocalService,

    @InjectRepository(Rol)
    private readonly rolRepository: Repository<Rol>,

    @InjectRepository(Usuario)
    private readonly usuarioRepository: Repository<Usuario>,

    @InjectRepository(Pantalla)
    private readonly pantallaRepository: Repository<Pantalla>,

    @InjectRepository(Permiso)
    private readonly permisoRepository: Repository<Permiso>,

    @InjectRepository(LocalAdjunto)
    private readonly localAdjuntoRepository: Repository<LocalAdjunto>,

    @InjectRepository(Contrato)
    private readonly contratoRepository: Repository<Contrato>,
  ) {}

  async executeSeed() {
    await this.insertSeed();
    return `Semilla Creada`;
  }

  private async insertSeed() {
    console.log('--- Limpiando Base de Datos y Reiniciando Secuencias ---');
    await this.rolRepository.manager.query(
      'TRUNCATE TABLE permisos, perfil, usuarios, pantallas, roles, locales_adjuntos, locales, plazas, contrato_locatarios, contratos RESTART IDENTITY CASCADE;',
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
    const userIdMap: Record<number, number> = {};
    let adminId = 1;
    for (let i = 0; i < usuarios.length; i++) {
      const usuario = usuarios[i];
      const actualRolId = roleIdMap[usuario.rolId] || usuario.rolId;
      const usuarioToCreate = {
        ...usuario,
        rolId: actualRolId,
      };

      console.log('Creando usuario:', usuario.nombreUsuario);
      const dbUsuario = await this.usuariosService.createUser(usuarioToCreate);
      userIdMap[i + 1] = dbUsuario.id;
      if (i === 0) {
        adminId = dbUsuario.id;
      }
    }

    console.log('--- Insertando Plazas ---');
    const plazaIdMap: Record<number, number> = {};
    for (let i = 0; i < plazas.length; i++) {
      const plaza = plazas[i];
      console.log('Creando plaza:', plaza.nombre);
      const dbPlaza = await this.plazasService.create(adminId, plaza);
      plazaIdMap[i + 1] = dbPlaza.id;
    }

    console.log('--- Insertando Locales ---');
    const localIdMap: Record<number, number> = {};
    for (let i = 0; i < locales.length; i++) {
      const { plazaIndex, ...localData } = locales[i];
      const plazaId = plazaIdMap[plazaIndex];
      if (!plazaId) {
        throw new Error(
          `Seed de locales: plazaIndex ${plazaIndex} no existe para el local '${localData.nombre}'.`,
        );
      }
      console.log('Creando local:', localData.nombre);
      const dbLocal = await this.localesService.create(adminId, {
        ...localData,
        plazaId,
      });
      localIdMap[i + 1] = dbLocal.id;
    }

    console.log('--- Insertando Adjuntos de Locales ---');
    for (const adjunto of localesAdjuntos) {
      const localId = localIdMap[adjunto.localIndex];
      if (!localId) {
        throw new Error(
          `Seed de adjuntos: localIndex ${adjunto.localIndex} no existe.`,
        );
      }
      const nuevoAdjunto = this.localAdjuntoRepository.create({
        tipoDocumento: adjunto.tipoDocumento,
        ruta: adjunto.ruta,
        fechaVencimiento: adjunto.fechaVencimiento
          ? new Date(adjunto.fechaVencimiento)
          : undefined,
        local: { id: localId },
        usuario: { id: adminId },
      });
      await this.localAdjuntoRepository.save(nuevoAdjunto);
    }

    console.log('--- Insertando Contratos ---');
    for (const contrato of contratos) {
      const localId = localIdMap[contrato.localIndex];
      const locatarioId = userIdMap[contrato.usuarioIndex];
      if (!localId) {
        throw new Error(
          `Seed de contratos: localIndex ${contrato.localIndex} no existe.`,
        );
      }
      if (!locatarioId) {
        throw new Error(
          `Seed de contratos: usuarioIndex ${contrato.usuarioIndex} no existe.`,
        );
      }
      console.log('Creando contrato:', contrato.folio);
      const nuevoContrato = this.contratoRepository.create({
        folio: contrato.folio,
        fechaInicio: new Date(contrato.fechaInicio),
        fechaTermino: new Date(contrato.fechaTermino),
        local: { id: localId },
        locatarios: [{ id: locatarioId }],
        usuario: { id: adminId },
      });
      await this.contratoRepository.save(nuevoContrato);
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
