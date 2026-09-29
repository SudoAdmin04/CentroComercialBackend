import { Injectable, Logger, NotFoundException } from '@nestjs/common';
import { Plaza } from './entities/plaza.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { Brackets, FindOptionsSelect, Not, Repository } from 'typeorm';
import { PaginacionDto } from 'src/common/dtos/paginacion.dto';
import { CreatePlazaDto } from './dto/request/create-plaza.dto';
import { UpdatePlazaDto } from './dto/request/update-plaza.dto';
import { PlazaResponseDto } from './dto/response/plaza-response.dto';
import { PlazaPaginatedResponseDto } from './dto/response/paginated-response.dto';
import { UpdateStatusRequestDto } from 'src/common/dtos/update-status-request.dto';

@Injectable()
export class PlazasService {
  private readonly selectOptions: FindOptionsSelect<Plaza> = {
    id: true,
    nombre: true,
    calle: true,
    colonia: true,
    estado: true,
    ciudad: true,
    telefono: true,
    activo: true,
    cp: true,
    numeroLocales: true,
    fechaInauguracion: true,
  };
  constructor(
    @InjectRepository(Plaza)
    private readonly plazaRepository: Repository<Plaza>,
  ) {}

  async create(userId: number, createPlazaDto: CreatePlazaDto): Promise<Plaza> {
    const plaza = this.plazaRepository.create({
      ...createPlazaDto,
      usuario: {
        id: userId,
      },
    });

    await this.plazaRepository.save(plaza);

    const savedPlaza = await this.plazaRepository.findOneOrFail({
      where: {
        id: plaza.id,
      },
      select: this.selectOptions,
    });

    return savedPlaza;
  }

  async findAll(): Promise<Plaza[]> {
    const allPlazas = await this.plazaRepository.find({
      select: this.selectOptions,
    });

    return allPlazas;
  }

  async findAllPaginated(
    paginacionDto: PaginacionDto,
  ): Promise<PlazaPaginatedResponseDto> {
    const { pagina = 1, registros = 10, buscar } = paginacionDto;
    const skip = (pagina - 1) * registros;

    const query = this.plazaRepository
      .createQueryBuilder('plaza')
      .select([
        'plaza.id',
        'plaza.nombre',
        'plaza.calle',
        'plaza.colonia',
        'plaza.estado',
        'plaza.ciudad',
        'plaza.telefono',
        'plaza.cp',
        'plaza.numeroLocales',
        'plaza.fechaInauguracion',
      ]);

    if (buscar && buscar.trim() !== '') {
      const term = `%${buscar}%`;
      query.andWhere(
        new Brackets((qb) => {
          qb.where('plaza.nombre ILIKE :term', { term })
            .orWhere('plaza.calle ILIKE :term', { term })
            .orWhere('plaza.colonia ILIKE :term', { term })
            .orWhere('plaza.estado ILIKE :term', { term })
            .orWhere('plaza.ciudad ILIKE :term', { term })
            .orWhere('plaza.cp ILIKE :term', { term });
        }),
      );
    }

    const [data, total] = await query
      .take(registros)
      .skip(skip)
      .orderBy('plaza.id', 'DESC')
      .getManyAndCount();

    return {
      total,
      data,
    };
  }

  async findOne(id: number): Promise<PlazaResponseDto> {
    const plaza = await this.plazaRepository.findOneOrFail({
      select: this.selectOptions,
      where: {
        id,
      },
    });

    return plaza;
  }

  async update(
    userId: number,
    id: number,
    updatePlazaDto: UpdatePlazaDto,
  ): Promise<Plaza> {
    const updatedPlaza = await this.plazaRepository.update(
      {
        id: id,
      },
      {
        ...updatePlazaDto,
        usuario: {
          id: userId,
        },
      },
    );

    if (updatedPlaza.affected === 0) {
      throw new NotFoundException('');
    }

    const savedPlaza = await this.plazaRepository.findOneOrFail({
      select: this.selectOptions,
      where: {
        id,
      },
    });

    return savedPlaza;
  }

  async updateStatus(
    userId: number,
    id: number,
    request: UpdateStatusRequestDto,
  ): Promise<void> {
    const updatedLocal = await this.plazaRepository.update(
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

    if (updatedLocal.affected === 0) {
      throw new NotFoundException(`La plaza no fue encontrada con id: ${id}`);
    }
  }
}
