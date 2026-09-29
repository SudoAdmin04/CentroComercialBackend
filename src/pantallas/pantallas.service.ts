import { Injectable } from '@nestjs/common';
import { CreatePantallaDto } from './dto/create-pantalla.dto';
import { UpdatePantallaDto } from './dto/update-pantalla.dto';
import { InjectRepository } from '@nestjs/typeorm';
import {
  Repository,
  ILike,
  FindOptionsSelect,
  FindOptionsRelations,
  Brackets,
} from 'typeorm';
import { Pantalla } from './entities/pantalla.entity';
import { BadRequestException } from '@nestjs/common';
import { PaginacionDto } from '../common/dtos/paginacion.dto';
import { skip } from 'node:test';
import { PantallaPaginatedResponseDto } from './dto/response/pantalla-paginated-response.dto';
import { UpdateStatusRequestDto } from 'src/common/dtos/update-status-request.dto';

@Injectable()
export class PantallasService {
  private readonly selectOptions: FindOptionsSelect<Pantalla> = {
    id: true,
    nombre: true,
    ruta: true,
    icono: true,
    subMenu: true,
    orden: true,
    activo: true,
    padre: {
      id: true,
      nombre: true,
      ruta: true,
    },
  };

  private readonly relations: FindOptionsRelations<Pantalla> = {
    padre: true,
  };

  constructor(
    @InjectRepository(Pantalla)
    private readonly pantallasRepository: Repository<Pantalla>,
  ) {}

  async crear(createPantallaDto: CreatePantallaDto): Promise<Pantalla> {
    const pantalla = await this.pantallasRepository.create({
      ...createPantallaDto,
      padre: {
        id: createPantallaDto.padreId,
      },
    });
    const data = await this.pantallasRepository.save(pantalla);

    const savedPantalla = await this.pantallasRepository.findOneOrFail({
      select: this.selectOptions,
      where: {
        id: data.id,
      },
      relations: this.relations,
    });

    return savedPantalla;
  }

  async buscar(): Promise<Pantalla[]> {
    const pantallas = await this.pantallasRepository.find({
      select: this.selectOptions,
      relations: this.relations,
      order: {
        id: 'DESC',
      },
    });
    return pantallas;
  }

  async paginado(
    paginacionDto: PaginacionDto,
  ): Promise<PantallaPaginatedResponseDto> {
    const { registros = 10, pagina = 1, buscar } = paginacionDto;
    const skip = (pagina - 1) * registros;
    const query = this.pantallasRepository
      .createQueryBuilder('pantalla')
      .select([
        'pantalla.id',
        'pantalla.nombre',
        'pantalla.ruta',
        'pantalla.icono',
        'pantalla.subMenu',
        'pantalla.orden',
        'pantalla.activo',
        'padre.id',
        'padre.nombre',
        'padre.ruta',
      ])
      .leftJoinAndSelect('pantalla.padre', 'padre');

    if (buscar && buscar.trim() !== '') {
      const term = `%${buscar}%`;
      query.andWhere(
        new Brackets((qb) => {
          qb.where('pantalla.nombre ILIKE :term', { term })
            .orWhere('pantalla.ruta ILIKE :term', { term })
            .orWhere('padre.nombre ILIKE :term', { term })
            .orWhere('padre.ruta ILIKE :term', { term });
        }),
      );
    }

    const [data, total] = await query
      .take(registros)
      .skip(skip)
      .orderBy('pantalla.id', 'DESC')
      .getManyAndCount();

    return { total, data };
  }

  async buscarPorId(id: number): Promise<Pantalla> {
    const pantalla = await this.pantallasRepository.findOneOrFail({
      select: this.selectOptions,
      where: { id },
      relations: this.relations,
    });

    return pantalla;
  }

  async actualizar(
    id: number,
    updatePantallaDto: UpdatePantallaDto,
  ): Promise<Pantalla> {
    const { padreId, ...data } = updatePantallaDto;

    const result = await this.pantallasRepository.update(
      {
        id: id,
      },
      {
        ...data,
        padre: padreId ? { id: padreId } : undefined,
      },
    );

    if (result.affected === 0) {
      throw new BadRequestException(`La pantalla ${id} no existe`);
    }

    const pantalla = await this.pantallasRepository.findOneOrFail({
      select: this.selectOptions,
      where: { id },
      relations: this.relations,
    });

    return pantalla;
  }

  async actualizarActivo(
    id: number,
    request: UpdateStatusRequestDto,
  ): Promise<void> {
    await this.pantallasRepository.update(
      {
        id: id,
      },
      {
        activo: request.activo,
      },
    );
  }

  async buscarPorRolId(rolId: number): Promise<Pantalla[]> {
    const pantalla = await this.pantallasRepository.find({
      select: {
        id: true,
        activo: true,
        nombre: true,
        ruta: true,
        icono: true,
        orden: true,
        subMenu: true,
        padre: {
          id: true,
          nombre: true,
          ruta: true,
        },
        permisos: {
          id: true,
          activo: true,
          ver: true,
          crear: true,
          editar: true,
          eliminar: true,
          adjuntos: true,
          reportes: true,
        },
      },
      where: { permisos: { rol: { id: rolId } } },
      relations: { permisos: true, padre: true },
    });

    return pantalla;
  }

  async buscarPorPadres(padreId: number): Promise<Pantalla[]> {
    const pantalla = await this.pantallasRepository.find({
      select: this.selectOptions,
      where: { padre: { id: padreId } },
      relations: this.relations,
    });
    return pantalla;
  }
}
