import { Injectable } from '@nestjs/common';
import { EventEmitter2, OnEvent } from '@nestjs/event-emitter';
import { NotificationEventDto } from 'src/common/dtos/notification-event.dto';
import { InventarioService } from './services/inventario/inventario.service';
import { UsuarioService } from 'src/usuario/usuario.service';
import { AppRoles } from 'src/common/enum/app-roles.enum';
import { CreateNotificationDto } from 'src/notificaciones/dto/request/create-notificacione.dto';

@Injectable()
export class AlmacenNotificationListener {
  constructor(
    private readonly usuarioService: UsuarioService,
    private readonly eventEmitter: EventEmitter2,
  ) {}

  @OnEvent('inventario.minimum-stock')
  async handleMinimumStocckEvent(event: NotificationEventDto) {
    const adminUsers = await this.usuarioService.findByRole(
      AppRoles.ADMINISTRADOR,
    );

    if (!adminUsers.length) return;

    const notification: CreateNotificationDto = {
      title: 'Stock Mínimo',
      message: event.message,
      type: event.type,
      module: event.module,
      resourceId: event.resourceId,
      userId: event.emitterUserId,
      targetUsers: adminUsers,
    };

    this.eventEmitter.emit('notification.minimum-stock', notification);
  }
}
