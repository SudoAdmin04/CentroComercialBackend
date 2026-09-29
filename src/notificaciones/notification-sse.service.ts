import { Injectable } from '@nestjs/common';
import { OnEvent } from '@nestjs/event-emitter';
import { Subject, Observable } from 'rxjs';
import { filter, map } from 'rxjs/operators';
import { NotificationService } from 'src/notificaciones/notification.service';
import { CreateNotificationDto } from 'src/notificaciones/dto/request/create-notificacione.dto';
import { NotificationType } from './enums/notification-types.enum';
import { NotificationEntities } from './enums/notification-entities.enum';

export interface SseMessageEvent {
  data: {
    recursoId: number | string;
    usuarioDestinoId: number;
    tipoNotificacion: NotificationType;
    modulo: NotificationEntities;
    mensaje: string;
    timestamp: string;
    localId?: number;
  };
}

@Injectable()
export class NotificationSseService {
  private readonly notificationEvent$ = new Subject<SseMessageEvent>();
  constructor(private readonly notificationService: NotificationService) {}

  @OnEvent('notification.*')
  async handleNotificationSendEvent(notification: CreateNotificationDto) {
    await this.notificationService.create(notification);

    notification.targetUsers.forEach((targetUser) => {
      const payload: SseMessageEvent = {
        data: {
          recursoId: notification.resourceId,
          usuarioDestinoId: targetUser,
          tipoNotificacion: notification.type,
          modulo: notification.module,
          mensaje: notification.message,
          timestamp: new Date().toISOString(),
          localId: notification.localId,
        },
      };

      this.notificationEvent$.next(payload);
    });
  }

  getNotificacionesForUsuario(userId: number): Observable<SseMessageEvent> {
    return this.notificationEvent$.asObservable().pipe(
      filter((event) => event.data.usuarioDestinoId === userId),
      map((event) => ({
        data: {
          recursoId: event.data.recursoId,
          usuarioDestinoId: event.data.usuarioDestinoId,
          tipoNotificacion: event.data.tipoNotificacion,
          modulo: event.data.modulo,
          mensaje: event.data.mensaje,
          timestamp: new Date().toISOString(),
          localId: event.data.localId,
        },
      })),
    );
  }
}
