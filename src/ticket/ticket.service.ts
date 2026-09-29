import {
  BadRequestException,
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { UpdateTicketDto } from './dto/request/update-ticket-request.dto';
import { InjectRepository } from '@nestjs/typeorm';
import {
  Between,
  Brackets,
  DataSource,
  FindOptionsRelations,
  FindOptionsSelect,
  Not,
  Repository,
} from 'typeorm';
import { Ticket } from './entity/ticket.entity';
import { TicketAdjunto } from './entity/ticket-adjunto.entity';
import { INewTicket } from './interface/INewTicket.interface';
import { TicketPaginatedResponseDto } from './dto/response/paginated-response.dto';
import { IGetTicket } from './interface/IGetTicket.interface';
import { EventEmitter2 } from '@nestjs/event-emitter';
import { NotificationType } from 'src/notificaciones/enums/notification-types.enum';
import { TicketStatus } from './enum/ticket-status.enum';
import { NotificationEntities } from 'src/notificaciones/enums/notification-entities.enum';
import { NotificationEventDto } from 'src/common/dtos/notification-event.dto';
import { RolesEnum } from 'src/roles/enums/roles.enum';
import { UsuarioService } from 'src/usuario/usuario.service';
import { getFormattedDates } from 'src/common/helpers/date/get-formatted-dates.dto';
import {
  ICalendarTicketPreview,
  IGetCalendarData,
} from './interface/ICalendarTicketPreview.interface';
import { Usuario } from 'src/usuario/entity';
import { TicketCategories } from './enum/ticket-categories.enum';

@Injectable()
export class TicketService {
  private readonly selectOptions: FindOptionsSelect<Ticket> = {
    id: true,
    uuid: true,
    titulo: true,
    estatus: true,
    descripcion: true,
    detalles: true,
    categoria: true,
    prioridad: true,
    fechaCreacion: true,
    fechaActualizacion: true,
    fechaResolucion: true,
    adjuntos: {
      id: true,
      ruta: true,
    },
    local: {
      id: true,
      nombre: true,
      plaza: {
        id: true,
        nombre: true,
      },
    },
    usuario: {
      id: true,
      nombreUsuario: true,
      correo: true,
      perfil: {
        id: true,
        nombre: true,
        apellidoPaterno: true,
      },
    },
    usuarioAsignado: {
      id: true,
      nombreUsuario: true,
      correo: true,
      perfil: {
        id: true,
        nombre: true,
        apellidoPaterno: true,
      },
    },
  };

  private readonly relations: FindOptionsRelations<Ticket> = {
    adjuntos: true,
    usuario: {
      perfil: true,
    },
    usuarioAsignado: {
      perfil: true,
    },
    local: {
      plaza: true,
    },
  };

  constructor(
    @InjectRepository(Ticket)
    private readonly ticketRepository: Repository<Ticket>,

    @InjectRepository(TicketAdjunto)
    private readonly ticketAdjuntoRepository: Repository<TicketAdjunto>,

    private dataSource: DataSource,

    private readonly usuariosService: UsuarioService,

    private readonly eventEmitter: EventEmitter2,
  ) {}

  async create(createTicketDto: INewTicket): Promise<Ticket> {
    const { userId, data, imagePaths } = createTicketDto;

    const result = await this.dataSource.transaction(async (manager) => {
      const newTicket = manager.create(Ticket, {
        ...data,
        usuario: {
          id: userId,
        },
        local: {
          id: data.localId,
        },
      });

      const savedTicket = await manager.save(newTicket);

      if (imagePaths && imagePaths.length > 0) {
        const ticketAttachments = imagePaths.map((imagePath) => {
          return manager.create(TicketAdjunto, {
            ruta: imagePath,
            ticket: {
              id: savedTicket.id,
            },
            usuario: {
              id: userId,
            },
          });
        });

        await manager.save(ticketAttachments);
      }

      return savedTicket;
    });

    const ticket = await this.ticketRepository.findOneOrFail({
      where: {
        uuid: result.uuid,
      },
      select: this.selectOptions,
      relations: this.relations,
    });

    const notificationEvent: NotificationEventDto = {
      resourceId: ticket.uuid,
      emitterUserId: userId,
      type: NotificationType.TICKET_CREADO,
      module: NotificationEntities.TICKETS,
      message: `El ticket "${ticket.titulo}" ha sido creado`,
      targetUsers: [],
      localId: ticket.local?.id,
    };

    this.eventEmitter.emit('ticket.new-ticket', notificationEvent);

    return ticket;
  }

  async findAllPaginated(
    payload: IGetTicket,
  ): Promise<TicketPaginatedResponseDto> {
    const { isAdmin, locales, userId, rolNombre, paginacionDto } = payload;
    const {
      pagina = 1,
      registros = 10,
      buscar,
      sinAsignar,
      ...filters
    } = paginacionDto;

    const skip = (pagina - 1) * registros;
    const query = this.ticketRepository
      .createQueryBuilder('ticket')
      .leftJoinAndSelect(
        'ticket.adjuntos',
        'ticketAdjuntos',
        'ticketAdjuntos.activo = :activo',
        { activo: true },
      )
      .leftJoinAndSelect('ticket.usuario', 'usuario')
      .leftJoinAndSelect('usuario.perfil', 'usuarioPerfil')
      .leftJoinAndSelect('ticket.usuarioAsignado', 'usuarioAsignado')
      .leftJoinAndSelect('usuarioAsignado.perfil', 'usuarioAsignadoPerfil')
      .leftJoinAndSelect('ticket.local', 'local')
      .leftJoinAndSelect('local.plaza', 'plaza')
      .select([
        'ticket.id',
        'ticket.uuid',
        'ticket.titulo',
        'ticket.estatus',
        'ticket.descripcion',
        'ticket.detalles',
        'ticket.categoria',
        'ticket.prioridad',
        'ticket.fechaCreacion',
        'ticket.fechaActualizacion',
        'ticket.fechaResolucion',
        'ticketAdjuntos.id',
        'ticketAdjuntos.ruta',
        'ticketAdjuntos.fechaActualizacion',
        'usuario.id',
        'usuario.nombreUsuario',
        'usuario.correo',
        'usuarioPerfil.id',
        'usuarioPerfil.nombre',
        'usuarioPerfil.apellidoPaterno',
        'usuarioAsignado.id',
        'usuarioAsignado.nombreUsuario',
        'usuarioAsignado.correo',
        'usuarioAsignadoPerfil.id',
        'usuarioAsignadoPerfil.nombre',
        'usuarioAsignadoPerfil.apellidoPaterno',
        'local.id',
        'local.nombre',
        'plaza.id',
        'plaza.nombre',
      ]);

    if (!isAdmin) {
      if (locales && locales.length > 0) {
        query.andWhere('local.id IN (:...locales)', { locales });
      }

      if (rolNombre === RolesEnum.MANTENIMIENTO) {
        query.andWhere(
          'ticket.usuarioAsignado.id IS NULL OR ticket.usuarioAsignado.id = :userId',
          {
            userId,
          },
        );
      }
    }

    if (sinAsignar !== undefined && sinAsignar !== null) {
      query.andWhere(
        `ticket.usuarioAsignado.id ${sinAsignar === true ? 'IS NOT NULL' : 'IS NULL'}`,
      );
    }

    Object.entries(filters).forEach(([key, value]) => {
      if (value !== undefined && value !== null) {
        query.andWhere(`ticket.${key} = :${key}`, { [key]: value });
      }
    });

    if (buscar && buscar.trim() !== '') {
      const term = `%${buscar.trim()}%`;

      query.andWhere(
        new Brackets((qb) => {
          qb.where('ticket.titulo ILIKE :term', { term })
            .orWhere('ticket.descripcion ILIKE :term', { term })
            .orWhere('ticket.detalles ILIKE :term', { term })
            .orWhere('local.nombre ILIKE :term', { term })
            .orWhere('plaza.nombre ILIKE :term', { term })
            .orWhere('usuario.correo ILIKE :term', { term })
            .orWhere('usuarioPerfil.nombre ILIKE :term', { term })
            .orWhere('usuarioPerfil.apellidoPaterno ILIKE :term', { term })
            .orWhere('usuarioAsignado.correo ILIKE :term', { term })
            .orWhere('usuarioAsignadoPerfil.nombre ILIKE :term', { term })
            .orWhere('usuarioAsignadoPerfil.apellidoPaterno ILIKE :term', {
              term,
            });
        }),
      );
    }

    const [tickets, total] = await query
      .orderBy('ticket.id', 'DESC')
      .skip(skip)
      .take(registros)
      .getManyAndCount();

    return {
      total,
      data: tickets,
    };
  }

  async findOne(id: string): Promise<Ticket> {
    const ticket = await this.ticketRepository.findOne({
      select: this.selectOptions,
      where: {
        uuid: id,
      },
      relations: this.relations,
    });

    if (!ticket) {
      throw new NotFoundException(`No se encontró el ticket con el id ${id}`);
    }

    return ticket;
  }

  async getCalendarTicket(
    startDate: string,
    endDate: string,
  ): Promise<IGetCalendarData> {
    const dates = getFormattedDates(startDate, endDate);

    const rawData = await this.ticketRepository
      .createQueryBuilder('ticket')
      .select('DATE(ticket.fechaCreacion)::text', 'fecha')
      .addSelect(
        `COUNT(CASE WHEN ticket.categoria = :categoria THEN 1 END)::integer`,
        'totalPreventivos',
      )
      .addSelect(
        `COUNT(CASE WHEN ticket.categoria != :categoria THEN 1 END)::integer`,
        'totalCorrectivos',
      )
      .addSelect(
        `ARRAY_REMOVE(ARRAY_AGG(DISTINCT local.nombre) FILTER (WHERE ticket.categoria = :categoria), NULL)`,
        'localesPreventivos',
      )
      .addSelect(
        `ARRAY_REMOVE(ARRAY_AGG(DISTINCT local.nombre) FILTER (WHERE ticket.categoria != :categoria), NULL)`,
        'localesCorrectivos',
      )
      .leftJoin('ticket.local', 'local')
      .where('ticket.fechaCreacion BETWEEN :fechaInicio AND :fechaFin', {
        fechaInicio: dates.startDate,
        fechaFin: dates.endDate,
        categoria: TicketCategories.PREVENTIVO,
      })
      .groupBy('fecha')
      .orderBy('fecha', 'ASC')
      .getRawMany();

    // Mapeamos los resultados a la estructura DTO esperada por el Frontend
    const preventivos: ICalendarTicketPreview[] = rawData
      .filter((row) => row.totalPreventivos > 0)
      .map((row) => ({
        fecha: row.fecha,
        totalTickets: row.totalPreventivos,
        locales: row.localesPreventivos || [],
      }));

    const correctivos: ICalendarTicketPreview[] = rawData
      .filter((row) => row.totalCorrectivos > 0)
      .map((row) => ({
        fecha: row.fecha,
        totalTickets: row.totalCorrectivos,
        locales: row.localesCorrectivos || [],
      }));

    return {
      tickets: correctivos,
      preventivos,
    };
  }

  async update(
    uuid: string,
    updateTicketDto: UpdateTicketDto,
  ): Promise<Ticket> {
    const { localId, ...data } = updateTicketDto;

    const ticket = await this.ticketRepository.findOneOrFail({
      select: this.selectOptions,
      where: {
        uuid: uuid,
      },
      relations: this.relations,
    });

    this.ticketRepository.merge(ticket, {
      ...data,
      local: localId ? { id: localId } : ticket.local,
    });

    return await this.ticketRepository.save(ticket);
  }

  async updateStatus(
    uuid: string,
    userId: number,
    estatus: TicketStatus,
  ): Promise<Ticket> {
    const ticket = await this.ticketRepository.findOneOrFail({
      select: this.selectOptions,
      where: {
        uuid: uuid,
      },
      relations: this.relations,
    });

    if (!ticket.usuarioAsignado && estatus === TicketStatus.EN_PROGRESO) {
      throw new BadRequestException('El ticket no tiene usuario asignado');
    }

    const lastStatus = ticket.estatus;

    if (ticket.estatus === estatus) {
      throw new BadRequestException(
        `El estatus del ticket ya es: ${ticket.estatus}`,
      );
    }

    ticket.estatus = estatus;

    await this.ticketRepository.save(ticket);

    const notificationEvent: NotificationEventDto = {
      resourceId: ticket.uuid,
      emitterUserId: userId,
      type: NotificationType.TICKET_ESTATUS,
      module: NotificationEntities.TICKETS,
      message: `El ticket "${ticket.titulo}" ha sido actualizado de ${lastStatus} a ${estatus}`,
      targetUsers: [ticket.usuario.id],
      localId: ticket.local.id,
    };
    this.eventEmitter.emit(
      'ticket.update-status',
      notificationEvent,
      ticket.usuario.id,
    );

    return ticket;
  }

  async asignTicket(
    uuid: string,
    userId: number | null | undefined,
    emitterUserId: number,
  ): Promise<Ticket> {
    const ticket = await this.ticketRepository.findOne({
      select: this.selectOptions,
      where: {
        uuid: uuid,
      },
      relations: this.relations,
    });

    if (!ticket) {
      throw new NotFoundException(`No se encontró el ticket con el id ${uuid}`);
    }

    let assignedUser: Usuario | null = null;

    if (userId) {
      assignedUser = await this.usuariosService.findOneById(userId);

      if (!assignedUser) {
        throw new NotFoundException(
          `El usuario con id ${userId} no se encontro.`,
        );
      }
    }

    ticket.usuarioAsignado = assignedUser;

    const savedTicket = await this.ticketRepository.save(ticket);

    if (assignedUser) {
      const notificationEvent: NotificationEventDto = {
        resourceId: ticket.uuid,
        emitterUserId: emitterUserId,
        type: NotificationType.TICKET_ASIGNADO,
        module: NotificationEntities.TICKETS,
        message: `Se te ha asignado el ticket: ${ticket.titulo}`,
        targetUsers: [assignedUser.id],
        localId: ticket.local.id,
      };

      this.eventEmitter.emit(
        'ticket.asign-user',
        notificationEvent,
        assignedUser.id,
      );
    }

    return savedTicket;
  }

  async addFilesToTicket(
    userId: number,
    ticketUuid: string,
    filePaths: string[],
  ): Promise<TicketAdjunto[]> {
    const ticket = await this.ticketRepository.findOne({
      select: {
        id: true,
        uuid: true,
        usuario: {
          id: true,
        },
      },
      where: {
        uuid: ticketUuid,
      },
      relations: {
        usuario: true,
        adjuntos: true,
      },
    });

    if (!ticket) {
      throw new NotFoundException(
        `No se encontró el ticket con el id ${ticketUuid}`,
      );
    }

    if (ticket.usuario.id !== userId) {
      throw new ForbiddenException(
        'No tienes permiso para agregar archivos a este ticket',
      );
    }

    const currentFilesCount = ticket.adjuntos?.length || 0;

    if (currentFilesCount + filePaths.length > 3) {
      throw new BadRequestException(
        'No se pueden agregar mas de 3 archivos al ticket',
      );
    }

    const adjuntos = filePaths.map((path) => ({
      ticket: { id: ticket.id },
      usuario: { id: userId },
      ruta: path,
    }));

    const createdAdjuntos = this.ticketAdjuntoRepository.create(adjuntos);

    return await this.ticketAdjuntoRepository.save(createdAdjuntos);
  }

  async getTicketsByDateRange(
    startDate: string,
    endDate: string,
  ): Promise<Ticket[]> {
    const dates = getFormattedDates(startDate, endDate);

    const tickets = await this.ticketRepository.find({
      select: {
        uuid: true,
        titulo: true,
        fechaCreacion: true,
        fechaResolucion: true,
        prioridad: true,
        categoria: true,
      },
      where: {
        fechaCreacion: Between(dates.startDate, dates.endDate),
      },
    });

    return tickets;
  }

  async deleteFileFromTicket(
    userId: number,
    ticketUuid: string,
    fileId: number,
  ): Promise<void> {
    const fileToDelete = await this.ticketAdjuntoRepository.findOne({
      where: {
        id: fileId,
        ticket: {
          uuid: ticketUuid,
        },
      },
      relations: {
        usuario: true,
      },
    });

    if (!fileToDelete) {
      throw new NotFoundException(
        `No se encontro el archivo en el ticket ${ticketUuid}`,
      );
    }

    if (userId !== fileToDelete.usuario.id) {
      throw new ForbiddenException(
        'No tienes permiso para eliminar este archivo',
      );
    }

    fileToDelete.activo = false;
    fileToDelete.usuario.id = userId;

    await this.ticketAdjuntoRepository.save(fileToDelete);
  }
}
