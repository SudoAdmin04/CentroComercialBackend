import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { FindOptionsWhere, ILike, Repository } from 'typeorm';
import { Permiso } from './entities/permiso.entity';
import { CreatePermisoFullRequestDto } from './dto/request/create-permiso-full-request.dto';
import { CreatePermisoDto } from './dto/request/create-permiso.dto-request';
import { CrearPermisoFullDto } from './dto/crear-permisos-full-seed.dto';

@Injectable()
export class PermisosService {
  constructor(
    @InjectRepository(Permiso)
    private readonly permisosRepository: Repository<Permiso>,
  ) {}

  async crearPermisos(
    userId: number,
    rolId: number,
    createPermisoDto: CreatePermisoDto,
  ): Promise<Permiso> {
    await this.permisosRepository.upsert(
      {
        ...createPermisoDto,
        usuario: {
          id: userId,
        },
        rol: {
          id: rolId,
        },
      },
      ['rolId', 'pantallaId'],
    );

    const nuevoPermiso = await this.permisosRepository.findOneByOrFail({
      rolId: rolId,
      pantallaId: createPermisoDto.pantallaId,
    });

    if (!nuevoPermiso) {
      throw new NotFoundException('Los permisos para este rol no existen.');
    }

    return nuevoPermiso;
  }

  async crearPermisosFull(
    userId: number,
    rolId: number,
    payload: CreatePermisoFullRequestDto,
  ): Promise<Permiso[]> {
    if (!payload || payload.pantallas.length === 0) {
      throw new BadRequestException('Payload es requerido');
    }

    const { pantallas } = payload;

    const permisosARegistrar = pantallas.map((pantalla) => ({
      rol: {
        id: rolId,
      },
      usuario: {
        id: userId,
      },
      pantalla: {
        id: pantalla.pantallaId,
      },
      ver: pantalla.ver ?? false,
      crear: pantalla.crear ?? false,
      editar: pantalla.editar ?? false,
      eliminar: pantalla.eliminar ?? false,
      adjuntos: pantalla.adjuntos ?? false,
      reportes: pantalla.reportes ?? false,
    }));

    await this.permisosRepository.upsert(permisosARegistrar, [
      'rolId',
      'pantallaId',
    ]);

    const permisosCreados = await this.permisosRepository.find({
      where: {
        rol: {
          id: rolId,
        },
      },
      order: {
        pantallaId: 'ASC',
      },
    });

    return permisosCreados;
  }

  async crearPermisosFullSeed(payload: CrearPermisoFullDto[]) {
    if (!payload || payload.length === 0) {
      throw new BadRequestException('Payload es requerido');
    }

    const permisos: Permiso[] = [];

    for (const item of payload) {
      const { usuarioId, rolId, pantallas } = item;

      for (const pantalla of pantallas) {
        permisos.push(
          this.permisosRepository.create({
            usuario: {
              id: usuarioId,
            },
            rol: {
              id: rolId,
            },
            pantallaId: pantalla.pantallaId,
            ver: pantalla.ver,
            crear: pantalla.crear,
            editar: pantalla.editar,
            eliminar: pantalla.eliminar,
            adjuntos: pantalla.adjuntos,
            reportes: pantalla.reportes,
          }),
        );
      }
    }

    return await this.permisosRepository.save(permisos);
  }

  async buscarPorRolId(rolId: number, buscar?: string): Promise<Permiso[]> {
    const where: FindOptionsWhere<Permiso> = {
      rol: {
        id: rolId,
      },
    };

    if (buscar) {
      where.pantalla = {
        nombre: ILike(`%${buscar}%`),
      };
    }

    const permisos = await this.permisosRepository.find({
      where,
      relations: {
        pantalla: true,
      },
    });

    if (!permisos) {
      throw new NotFoundException(
        'No se encontraron permisos registrados para el rol.',
      );
    }

    return permisos;
  }

  async eliminarPermisos(rolId: number): Promise<void> {
    await this.permisosRepository.delete({
      rol: {
        id: rolId,
      },
    });
  }
}
