import { EventEmitter2, OnEvent } from '@nestjs/event-emitter';
import { NotificationEventDto } from 'src/common/dtos/notification-event.dto';
import { Contrato } from './entity/contrato.entity';
import { Injectable } from '@nestjs/common';
import { CreateNotificationDto } from 'src/notificaciones/dto/request/create-notificacione.dto';

@Injectable()
export class ContratoNotificationListener {
  constructor(private readonly eventEmitter: EventEmitter2) {}

  @OnEvent('contract.expiring-contract')
  async handleExpiringContract(event: NotificationEventDto) {
    const notification: CreateNotificationDto = {
      title: 'Contrato por expirar',
      message: event.message,
      type: event.type,
      module: event.module,
      resourceId: event.resourceId,
      userId: event.emitterUserId,
      targetUsers: event.targetUsers,
      localId: event.localId,
    };

    this.eventEmitter.emit('notification.expiring-contract', notification);
  }
}
