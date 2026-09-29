import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateAlmacenRequestDto } from '../../dto/almacen/request/create-almacen.dto';
import { UpdateAlmacenRequestDto } from '../../dto/almacen/request/update-almacen.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Almacen } from '../../entities/almacen.entity';
import {
  Brackets,
  FindOptionsRelations,
  FindOptionsSelect,
  Repository,
} from 'typeorm';
import { DropdownFillerResponseDto } from 'src/common/dtos/dropdown-filler-response.dto';
import { PaginacionDto } from 'src/common/dtos/paginacion.dto';
import { UpdateStatusRequestDto } from 'src/common/dtos/update-status-request.dto';
import { IBaseService } from 'src/common/interfaces/base-service.interface';
import { IPaginatedResponse } from 'src/common/interfaces/paginated-response.interface';

@Injectable()
export class AlmacenService implements IBaseService<
  Almacen,
  CreateAlmacenRequestDto,
  UpdateAlmacenRequestDto
> {
  private readonly selectOptions: FindOptionsSelect<Almacen> = {
    id: true,
    nombre: true,
    descripcion: true,
    activo: true,
    plaza: {
      id: true,
      nombre: true,
    },
  };

  private readonly relations: FindOptionsRelations<Almacen> = {
    plaza: true,
  };

  constructor(
    @InjectRepository(Almacen)
    private readonly almacenRepository: Repository<Almacen>,
  ) {}

  async create(
    userId: number,
    request: CreateAlmacenRequestDto,
  ): Promise<Almacen> {
    const newAlmacen = this.almacenRepository.create({
      ...request,
      plaza: {
        id: request.plazaId,
      },
      usuario: {
        id: userId,
      },
    });

    await this.almacenRepository.save(newAlmacen);

    const createdAlmacen = await this.almacenRepository.findOneOrFail({
      select: this.selectOptions,
      where: {
        id: newAlmacen.id,
      },
      relations: this.relations,
    });

    return createdAlmacen;
  }

  async findAllDropdown(): Promise<DropdownFillerResponseDto[]> {
    const almacenList = await this.almacenRepository.find({
      select: this.selectOptions,
    });

    const labels: DropdownFillerResponseDto[] = almacenList.map((almacen) => ({
      id: almacen.id,
      label: almacen.nombre,
    }));

    return labels;
  }

  async findOneById(id: number): Promise<Almacen> {
    const almacen = await this.almacenRepository.findOneOrFail({
      select: this.selectOptions,
      where: {
        id: id,
      },
      relations: this.relations,
    });

    return almacen;
  }

  async findAllPaginated(
    request: PaginacionDto,
  ): Promise<IPaginatedResponse<Almacen>> {
    const { pagina = 1, registros = 10, buscar } = request;

    const skip = (pagina - 1) * registros;

    const query = this.almacenRepository
      .createQueryBuilder('almacen')
      .leftJoinAndSelect('almacen.plaza', 'plaza')
      .select([
        'almacen.id',
        'almacen.nombre',
        'almacen.descripcion',
        'almacen.activo',
        'plaza.id',
        'plaza.nombre',
      ]);

    if (buscar && buscar.trim() != '') {
      const term = `%${buscar}%`;

      query.andWhere(
        new Brackets((qb) => {
          qb.where('almacen.nombre ilike :term', { term })
            .orWhere('almacen.descripcion ilike :term', { term })
            .orWhere('plaza.nombre ilike :term', { term });
        }),
      );
    }

    const [almacenList, total] = await query
      .skip(skip)
      .take(registros)
      .orderBy('almacen.id', 'DESC')
      .getManyAndCount();

    return { total, data: almacenList };
  }

  async update(
    userId: number,
    id: number,
    request: UpdateAlmacenRequestDto,
  ): Promise<Almacen> {
    const almacen = await this.almacenRepository.findOne({
      where: {
        id: id,
      },
      relations: this.relations,
    });

    if (!almacen) {
      throw new NotFoundException('El almacen no existe.');
    }

    this.almacenRepository.merge(almacen, {
      ...request,
      ...(request.plazaId && {
        plaza: { id: request.plazaId },
      }),
      usuario: { id: userId },
    });

    return await this.almacenRepository.save(almacen);
  }

  async updateStatus(
    userId: number,
    id: number,
    request: UpdateStatusRequestDto,
  ): Promise<void> {
    const updatedAlmacen = await this.almacenRepository.update(
      {
        id: id,
      },
      {
        activo: request.activo,
        usuario: {
          id: userId,
        },
      },
    );

    if (updatedAlmacen.affected === 0) {
      throw new NotFoundException('El almacen no existe.');
    }
  }
}
