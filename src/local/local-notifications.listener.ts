import { Injectable } from '@nestjs/common';
import { EventEmitter2, OnEvent } from '@nestjs/event-emitter';
import { NotificationEventDto } from 'src/common/dtos/notification-event.dto';
import { CreateNotificationDto } from 'src/notificaciones/dto/request/create-notificacione.dto';

@Injectable()
export class LocalNotificationListener {
  constructor(private readonly eventEmitter: EventEmitter2) {}

  @OnEvent('local.expiring-document')
  async handleLocalExpiringDocument(event: NotificationEventDto) {
    const notification: CreateNotificationDto = {
      title: 'Documento por vencer',
      message: event.message,
      type: event.type,
      userId: event.emitterUserId,
      module: event.module,
      targetUsers: event.targetUsers,
      resourceId: event.resourceId,
      localId: event.localId,
    };

    this.eventEmitter.emit(
      'notification.local-expiring-document',
      notification,
    );
  }
}
