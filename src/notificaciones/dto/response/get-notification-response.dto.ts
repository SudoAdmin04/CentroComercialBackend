import { ApiProperty } from '@nestjs/swagger';
import { Expose, Type } from 'class-transformer';
import { NotificationEntities } from 'src/notificaciones/enums/notification-entities.enum';
import { NotificationType } from 'src/notificaciones/enums/notification-types.enum';

export class UserNotificationResponseDto {
  @ApiProperty({
    example: 'Usuario 1',
  })
  @Expose()
  nombreUsuario: string;
}

export class GetNotificationResponseDto {
  @ApiProperty({
    description: 'ID de la notificación',
    example: 1,
  })
  @Expose()
  id: number;

  @ApiProperty({
    description: 'Título de la notificación',
    example: 'Notificación de prueba',
  })
  @Expose()
  titulo: string;

  @ApiProperty({
    description: 'Mensaje de la notificación',
    example: 'Mensaje de prueba',
  })
  @Expose()
  mensaje: string;

  @ApiProperty({
    description: 'Tipo de notificación',
    enum: NotificationType,
    example: NotificationType.DOCUMENTO_EXPIRADO,
  })
  @Expose()
  tipo: NotificationType;

  @ApiProperty({
    description: 'Modulo de la notificacion',
    example: NotificationEntities.TICKETS,
    enum: NotificationEntities,
  })
  @Expose()
  modulo: NotificationEntities;

  @ApiProperty({
    description: 'Recurso asociado a la notificación',
    example: 1,
  })
  @Expose()
  recursoId: number;

  @ApiProperty({
    description: 'Fecha de creación',
    example: '2022-01-01T00:00:00.000Z',
  })
  @Expose()
  fechaCreacion: Date;

  @ApiProperty({
    example: true,
  })
  @Expose()
  leida: boolean;

  @ApiProperty({
    example: 10,
  })
  @Expose()
  localId?: number;

  @ApiProperty({
    description: 'Usuario que creó la notificación',
    type: () => UserNotificationResponseDto,
  })
  @Type(() => UserNotificationResponseDto)
  @Expose()
  usuario: UserNotificationResponseDto;
}
