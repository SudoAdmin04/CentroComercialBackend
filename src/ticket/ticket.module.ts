import { Module } from '@nestjs/common';
import { TicketService } from './ticket.service';
import { TicketsController } from './ticket.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { TicketAdjunto } from './entity/ticket-adjunto.entity';
import { Ticket } from './entity/ticket.entity';
import { UploadsModule } from 'src/uploads/uploads.module';
import { NotificacionesModule } from 'src/notificaciones/notification.module';
import { UsuarioModule } from 'src/usuario/usuario.module';
import { TicketNotificationListener } from './ticket-notification.listener';
import { NotificationSseService } from 'src/notificaciones/notification-sse.service';

@Module({
  imports: [
    TypeOrmModule.forFeature([Ticket, TicketAdjunto]),
    UploadsModule,
    NotificacionesModule,
    UsuarioModule,
  ],
  controllers: [TicketsController],
  providers: [TicketService, TicketNotificationListener],
  exports: [TicketService],
})
export class TicketModule {}
