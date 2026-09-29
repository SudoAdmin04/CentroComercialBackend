import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Notificacion } from './entities/notificacion.entity';
import {
  FindOptionsRelations,
  FindOptionsSelect,
  In,
  Repository,
} from 'typeorm';
import { CreateNotificationDto } from './dto/request/create-notificacione.dto';
import { GetNotificationPagedResponseDto } from './dto/response/get-notification-paged-response.dto';
import { Brackets } from 'typeorm/browser';
import { GetNotificationPagedRequestDto } from './dto/request/get-notification-paged-request.dto';
import { GetLatestNotificationsResponseDto } from './dto/response/get-latest-notifications-response.dto';
import { TransformResponse } from 'src/common/dtos/base-responses.dto';
import { GetNotificationResponseDto } from './dto/response/get-notification-response.dto';

@Injectable()
export class NotificationService {
  private readonly selectOptions: FindOptionsSelect<Notificacion> = {
    id: true,
    titulo: true,
    mensaje: true,
    tipo: true,
    recursoId: true,
    modulo: true,
    fechaCreacion: true,
    localId: true,
    usuario: {
      nombreUsuario: true,
    },
  };

  private readonly relations: FindOptionsRelations<Notificacion> = {
    usuario: {
      perfil: true,
    },
  };

  constructor(
    @InjectRepository(Notificacion)
    private readonly notificationRepository: Repository<Notificacion>,
  ) {}

  async create(createNotificationDto: CreateNotificationDto): Promise<void> {
    const { targetUsers: usuariosDestino, ...data } = createNotificationDto;

    const nuevasNotificaciones = usuariosDestino?.map((usuario) => {
      return this.notificationRepository.create({
        titulo: data.title,
        tipo: data.type,
        mensaje: data.message,
        recursoId: data.resourceId,
        localId: data.localId,
        modulo: data.module,
        usuario: {
          id: data.userId,
        },
        usuarioDestino: {
          id: usuario,
        },
      });
    });

    await this.notificationRepository.save(nuevasNotificaciones);
  }

  async findTop10(userId: number): Promise<GetLatestNotificationsResponseDto> {
    const notifications = await this.notificationRepository.find({
      select: this.selectOptions,
      where: {
        usuarioDestino: {
          id: userId,
        },
        leida: false,
      },
      relations: this.relations,
      take: 10,
      order: {
        fechaCreacion: 'DESC',
      },
    });

    const unreadCount = await this.notificationRepository.count({
      where: {
        usuarioDestino: {
          id: userId,
        },
        leida: false,
      },
    });

    return {
      sinLeer: unreadCount,
      notificaciones:
        TransformResponse.fromEntityArray<GetNotificationResponseDto>(
          GetNotificationResponseDto,
          notifications,
        ),
    };
  }

  async findPaged(
    userId: number,
    request: GetNotificationPagedRequestDto,
  ): Promise<GetNotificationPagedResponseDto> {
    const { registros, pagina, buscar, ...filters } = request;
    const skip = (pagina - 1) * registros;

    const query = this.notificationRepository
      .createQueryBuilder('notificaciones')
      .select([
        'notificaciones.id',
        'notificaciones.titulo',
        'notificaciones.tipo',
        'notificaciones.modulo',
        'notificaciones.mensaje',
        'notificaciones.leida',
        'notificaciones.recursoId',
      ])
      .where(
        'notificaciones.usuarioDestino.id = :userId AND notificaciones.localId = :localId',
        {
          userId,
          localId: filters.localId,
        },
      );

    Object.entries(filters).forEach(([key, value]) => {
      if (value !== undefined && value !== null) {
        query.andWhere(`notificaciones.${key} = :${key}`, { [key]: value });
      }
    });

    if (buscar && buscar.trim() !== '') {
      const term = `%${buscar}%`;

      query.andWhere(
        new Brackets((qb) => {
          qb.where('notificaciones.titulo ILIKE :term', { term }).orWhere(
            'notificaciones.mensaje ILIKE :term',
            { term },
          );
        }),
      );
    }

    const [notifications, total] = await query
      .take(registros)
      .skip(skip)
      .orderBy('notificaciones.fechaCreacion', 'DESC')
      .getManyAndCount();

    return {
      total,
      data: notifications,
    };
  }

  async setAsRead(userId: number, notificationsIds: number[]): Promise<void> {
    if (notificationsIds && notificationsIds.length > 0) {
      await this.notificationRepository.update(
        {
          usuarioDestino: {
            id: userId,
          },
          id: In(notificationsIds),
        },
        {
          leida: true,
        },
      );

      return;
    }

    await this.notificationRepository.update(
      {
        usuarioDestino: {
          id: userId,
        },
      },
      {
        leida: true,
      },
    );

    return;
  }
}
