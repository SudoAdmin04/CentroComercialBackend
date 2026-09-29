import {
  BadRequestException,
  Injectable,
  Logger,
  NotFoundException,
} from '@nestjs/common';
import { CreateMantenimientoDto } from './dto/request/create-mantenimiento.dto';
import { UpdateMantenimientoDto } from './dto/request/update-mantenimiento.dto';
import { IBaseService } from 'src/common/interfaces/base-service.interface';
import { Mantenimiento } from './entities/mantenimiento.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { Between, Brackets, LessThanOrEqual, Repository } from 'typeorm';
import { MantenimientoFrecuencia } from './enum/mantenimiento-frecuencia.enum';
import { getNextExecutionDate } from 'src/common/helpers/date/calculate-next-execution-date';
import { IPaginatedResponse } from 'src/common/interfaces/paginated-response.interface';
import { GetMantenimientoPagedRequestDto } from './dto/request/get-mantenimiento-paged-request.dto';
import { UpdateStatusRequestDto } from 'src/common/dtos/update-status-request.dto';
import { CreateTicketDto } from 'src/ticket/dto/request/create-ticket-request.dto';
import { TicketCategories } from 'src/ticket/enum/ticket-categories.enum';
import { TicketPriority } from 'src/ticket/enum/ticket-prioritys.enum';
import { TicketService } from 'src/ticket/ticket.service';
import { INewTicket } from 'src/ticket/interface/INewTicket.interface';

@Injectable()
export class MantenimientosService implements IBaseService<
  Mantenimiento,
  CreateMantenimientoDto,
  UpdateMantenimientoDto
> {
  private readonly logger = new Logger(MantenimientosService.name);

  constructor(
    @InjectRepository(Mantenimiento)
    private readonly mantenimientoRepository: Repository<Mantenimiento>,

    private readonly ticketService: TicketService,
  ) {}

  async create(
    userId: number,
    request: CreateMantenimientoDto,
  ): Promise<Mantenimiento> {
    const { frecuencia, ...parameters } = request;

    if (frecuencia !== MantenimientoFrecuencia.PERSONALIZADO) {
      parameters.diasSemana = undefined;
      parameters.intervalo = undefined;
    }

    const [year, month, day] = parameters.fechaInicio.split('-').map(Number);

    const initialDate = new Date(year, month - 1, day);

    const nextExecutionDate = getNextExecutionDate(
      frecuencia,
      initialDate,
      parameters.diasSemana,
      parameters.intervalo,
    );

    const newMaintenance = this.mantenimientoRepository.create({
      ...parameters,
      fechaInicio: initialDate,
      frecuencia: frecuencia,
      fechaProximaEjecucion: nextExecutionDate,
      usuario: {
        id: userId,
      },
    });

    return await this.mantenimientoRepository.save(newMaintenance);
  }

  async findAllPaginated(
    request: GetMantenimientoPagedRequestDto,
  ): Promise<IPaginatedResponse<Mantenimiento>> {
    const { pagina = 1, registros = 10, buscar, ...filters } = request;

    const skip = (pagina - 1) * registros;

    const filterMap = Object.keys(filters).map((key) => {
      return { key, field: `mantenimiento.${key}` };
    });

    const query = this.mantenimientoRepository
      .createQueryBuilder('mantenimiento')
      .select([
        'mantenimiento.id',
        'mantenimiento.nombre',
        'mantenimiento.descripcion',
        'mantenimiento.frecuencia',
        'mantenimiento.activo',
        'mantenimiento.intervalo',
        'mantenimiento.diasSemana',
        'mantenimiento.fechaInicio',
        'mantenimiento.fechaProximaEjecucion',
      ]);

    filterMap.forEach(({ key, field }) => {
      const value = filters[key];

      if (value !== undefined && value !== null) {
        query.andWhere(`${field} = :${key}`, { [key]: value });
      }
    });

    if (buscar && buscar.trim() !== '') {
      const term = `%${buscar}%`;

      query.andWhere(
        new Brackets((qb) => {
          qb.where('mantenimiento.nombre ILIKE :term', { term }).orWhere(
            'mantenimiento.descripcion ILIKE :term',
            { term },
          );
        }),
      );
    }

    const [data, total] = await query
      .skip(skip)
      .take(registros)
      .orderBy('mantenimiento.id', 'DESC')
      .getManyAndCount();

    return { total, data };
  }

  async update(
    userId: number,
    id: number,
    request: UpdateMantenimientoDto,
  ): Promise<Mantenimiento> {
    const { frecuencia, ...parameters } = request;

    const maintenance = await this.mantenimientoRepository.findOne({
      where: {
        id: id,
      },
    });

    if (!maintenance) {
      throw new NotFoundException(`Mantenimiento con id ${id} no existe`);
    }

    if (
      parameters.diasSemana &&
      parameters.diasSemana.length !== 0 &&
      parameters.intervalo &&
      frecuencia !== MantenimientoFrecuencia.PERSONALIZADO
    ) {
      throw new BadRequestException(
        'Los dias de la semana y el intervalo solo se pueden definir en frecuencias personalizadas.',
      );
    }

    if (frecuencia && frecuencia !== MantenimientoFrecuencia.PERSONALIZADO) {
      parameters.diasSemana = undefined;
      parameters.intervalo = undefined;
    }

    if (parameters.fechaInicio) {
      const [year, month, day] = parameters.fechaInicio.split('-').map(Number);

      const initialDate = new Date(year, month - 1, day);

      const newFrecuencia = frecuencia ? frecuencia : maintenance.frecuencia;

      const nextExecutionDate = getNextExecutionDate(
        newFrecuencia,
        initialDate,
        parameters.diasSemana,
        parameters.intervalo,
      );

      maintenance.fechaProximaEjecucion = nextExecutionDate;
    }

    const updatedMaintenance = this.mantenimientoRepository.merge(maintenance, {
      ...parameters,
      frecuencia: frecuencia ?? maintenance.frecuencia,
      usuario: {
        id: userId,
      },
    });

    return await this.mantenimientoRepository.save(updatedMaintenance);
  }

  async updateStatus(
    userId: number,
    id: number,
    request: UpdateStatusRequestDto,
  ): Promise<void> {
    const updatedMantenimiento = await this.mantenimientoRepository.update(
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

    if (updatedMantenimiento.affected === 0) {
      throw new NotFoundException(`Mantenimiento con id ${id} no existe`);
    }

    return;
  }

  async findNextMaintenances(): Promise<void> {
    const today = new Date();

    const maintenances = await this.mantenimientoRepository.find({
      where: {
        fechaProximaEjecucion: LessThanOrEqual(today),
        activo: true,
      },
    });

    for (const maintenance of maintenances) {
      try {
        const dto: CreateTicketDto = {
          titulo: maintenance.nombre,
          descripcion: maintenance.descripcion,
          localId: undefined,
          categoria: TicketCategories.PREVENTIVO,
          prioridad: TicketPriority.ALTA,
        };

        const request: INewTicket = {
          userId: 2,
          data: dto,
        };

        await this.ticketService.create(request);

        const [year, month, day] = maintenance.fechaProximaEjecucion
          .toString()
          .split('-')
          .map(Number);

        const initialNextDate = new Date(year, month - 1, day);

        const nextEjecutionDate = getNextExecutionDate(
          maintenance.frecuencia,
          initialNextDate,
          maintenance.diasSemana,
          maintenance.intervalo,
        );

        await this.mantenimientoRepository.update(
          {
            id: maintenance.id,
          },
          {
            fechaProximaEjecucion: nextEjecutionDate,
          },
        );
      } catch (err) {
        this.logger.error(
          `ERROR AL CREAR EL TICKET PARA EL MANTENIMIENTO CON ID ${maintenance.id} Y NOMBRE ${maintenance.nombre}`,
          err,
        );
      }
    }
  }
}
