import { Module } from '@nestjs/common';
import { NotificationService } from './notification.service';
import { NotificacionesController } from './notificacion.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Notificacion } from './entities/notificacion.entity';
import { NotificationSseService } from './notification-sse.service';
import { UsuarioModule } from 'src/usuario/usuario.module';

@Module({
  imports: [TypeOrmModule.forFeature([Notificacion]), UsuarioModule],
  controllers: [NotificacionesController],
  providers: [NotificationService, NotificationSseService],
  exports: [NotificationService],
})
export class NotificacionesModule {}
