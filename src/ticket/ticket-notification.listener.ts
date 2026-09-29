import { Injectable } from '@nestjs/common';
import { EventEmitter2, OnEvent } from '@nestjs/event-emitter';
import { NotificationEventDto } from 'src/common/dtos/notification-event.dto';
import { CreateNotificationDto } from 'src/notificaciones/dto/request/create-notificacione.dto';
import { UsuarioService } from 'src/usuario/usuario.service';

@Injectable()
export class TicketNotificationListener {
  constructor(
    private readonly userService: UsuarioService,
    private readonly eventEmitter: EventEmitter2,
  ) {}

  @OnEvent('ticket.new-ticket')
  async handleTicketCreateEvent(event: NotificationEventDto) {
    const maintenanceUsers = await this.userService.findByRole(4);

    const targets = maintenanceUsers.filter(
      (usuario) => usuario !== event.emitterUserId,
    );

    if (!targets.length) return;

    const notificacion: CreateNotificationDto = {
      title: 'Nuevo ticket',
      message: event.message,
      type: event.type,
      module: event.module,
      resourceId: event.resourceId,
      userId: event.emitterUserId,
      targetUsers: targets,
      localId: event.localId,
    };

    this.eventEmitter.emit('notification.new-ticket', notificacion);
  }

  @OnEvent('ticket.update-status')
  async handleTicketUpdateStatus(
    event: NotificationEventDto,
    targetUser: number,
  ) {
    if (event.emitterUserId === targetUser) {
      return;
    }

    const notificacion: CreateNotificationDto = {
      title: 'Ticket actualizado',
      message: event.message,
      type: event.type,
      module: event.module,
      resourceId: event.resourceId,
      userId: event.emitterUserId,
      targetUsers: [targetUser],
      localId: event.localId,
    };

    this.eventEmitter.emit('notification.update-ticket', notificacion);
  }

  @OnEvent('ticket.asign-user')
  async handelTicketAsignUser(event: NotificationEventDto, targetUser: number) {
    if (event.emitterUserId === targetUser) {
      return;
    }

    const notificacion: CreateNotificationDto = {
      title: 'Ticket asignado',
      message: event.message,
      type: event.type,
      module: event.module,
      resourceId: event.resourceId,
      userId: event.emitterUserId,
      targetUsers: [targetUser],
      localId: event.localId,
    };

    this.eventEmitter.emit('notification.asign-user', notificacion);
  }
}
