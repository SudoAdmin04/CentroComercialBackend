import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { CreateUnidadMedidaRequestDto } from 'src/almacen/dto/unidad-medida/request/create-unidad-medida.dto';
import { UpdateUnidadMedidaRequestDto } from 'src/almacen/dto/unidad-medida/request/update-unidad-medida.dto';
import { GetUnidadMedidaPagedResponseDto } from 'src/almacen/dto/unidad-medida/response/get-unidad-medida-paged.dto';
import { GetUnidadMedidaResponseDto } from 'src/almacen/dto/unidad-medida/response/get-unidad-medida.dto';
import { UnidadMedida } from 'src/almacen/entities/unidad-medida.entity';
import { DropdownFillerResponseDto } from 'src/common/dtos/dropdown-filler-response.dto';
import { PaginacionDto } from 'src/common/dtos/paginacion.dto';
import { UpdateStatusRequestDto } from 'src/common/dtos/update-status-request.dto';
import { IBaseService } from 'src/common/interfaces/base-service.interface';
import { IPaginatedResponse } from 'src/common/interfaces/paginated-response.interface';
import { Brackets, FindOptionsSelect, Repository } from 'typeorm';

@Injectable()
export class UnidadMedidaService implements IBaseService<
  UnidadMedida,
  CreateUnidadMedidaRequestDto,
  UpdateUnidadMedidaRequestDto
> {
  private readonly selectOptions: FindOptionsSelect<UnidadMedida> = {
    id: true,
    nombre: true,
    siglas: true,
    activo: true,
  };

  constructor(
    @InjectRepository(UnidadMedida)
    private readonly unidadMedidaRepository: Repository<UnidadMedida>,
  ) {}

  async create(
    userId: number,
    request: CreateUnidadMedidaRequestDto,
  ): Promise<UnidadMedida> {
    const { nombre, siglas } = request;

    const newUnidad = this.unidadMedidaRepository.create({
      nombre,
      siglas,
      activo: true,
      usuario: {
        id: userId,
      },
    });

    return await this.unidadMedidaRepository.save(newUnidad);
  }

  async findAllDropdown(): Promise<DropdownFillerResponseDto[]> {
    const unidadMedidaList = await this.unidadMedidaRepository.find();

    const labels: DropdownFillerResponseDto[] = unidadMedidaList.map(
      (unidad) => ({
        id: unidad.id,
        label: unidad.nombre,
      }),
    );

    return labels;
  }

  async findOneById(id: number): Promise<UnidadMedida> {
    const unidadMedida = await this.unidadMedidaRepository.findOne({
      select: this.selectOptions,
      where: {
        id: id,
      },
    });

    if (!unidadMedida)
      throw new NotFoundException('La unidad de medida no existe.');

    return unidadMedida;
  }

  async findAllPaginated(
    request: PaginacionDto,
  ): Promise<IPaginatedResponse<UnidadMedida>> {
    const { pagina = 1, registros = 10, buscar } = request;

    const skip = (pagina - 1) * registros;

    const query = this.unidadMedidaRepository
      .createQueryBuilder('unidadMedida')
      .select([
        'unidadMedida.id',
        'unidadMedida.nombre',
        'unidadMedida.siglas',
        'unidadMedida.activo',
      ]);

    if (buscar && buscar.trim() !== '') {
      const term = `%${buscar}%`;

      query.andWhere(
        new Brackets((qb) => {
          qb.where('unidadMedida.nombre ILIKE :term', { term }).orWhere(
            'unidadMedida.siglas ILIKE :term',
            { term },
          );
        }),
      );
    }

    const [data, total] = await query
      .skip(skip)
      .take(registros)
      .orderBy('unidadMedida.id', 'DESC')
      .getManyAndCount();

    return { total, data };
  }

  async update(
    userId: number,
    id: number,
    request: UpdateUnidadMedidaRequestDto,
  ): Promise<UnidadMedida> {
    const unidadMedida = await this.unidadMedidaRepository.findOne({
      select: this.selectOptions,
      where: {
        id: id,
      },
    });

    if (!unidadMedida)
      throw new NotFoundException('La unidad de medida no existe.');

    this.unidadMedidaRepository.merge(unidadMedida, {
      ...request,
      usuario: {
        id: userId,
      },
    });

    return await this.unidadMedidaRepository.save(unidadMedida);
  }

  async updateStatus(
    userId: number,
    id: number,
    request: UpdateStatusRequestDto,
  ): Promise<void> {
    const updatedUnidad = await this.unidadMedidaRepository.update(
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

    if (updatedUnidad.affected === 0)
      throw new NotFoundException('La unidad de medida no existe.');
  }
}
