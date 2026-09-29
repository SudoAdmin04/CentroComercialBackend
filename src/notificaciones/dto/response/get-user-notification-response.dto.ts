import { ApiProperty } from '@nestjs/swagger';
import { LocalFileType } from 'src/local/enum/file-types-enum';
import { NotificationEntities } from 'src/notificaciones/enums/notification-entities.enum';
import { NotificationType } from 'src/notificaciones/enums/notification-types.enum';

export class GetUserNotificationResponseDto {
  @ApiProperty({
    example: '10',
  })
  recursoId: string;

  @ApiProperty({
    example: 10,
  })
  usuarioDestinoId: number;

  @ApiProperty({
    example: NotificationType.DOCUMENTO_EXPIRADO,
    enum: NotificationType,
  })
  tipoNotificacion: NotificationType;

  @ApiProperty({
    example: NotificationEntities.PLAZAS,
    enum: NotificationEntities,
  })
  modulo: NotificationEntities;

  @ApiProperty({
    example: `Documento por expirar ${LocalFileType.RECIBO_AGUA} para el local 10`,
  })
  mensaje: string;

  @ApiProperty({
    example: '2026-08-21T18:56:43.346Z',
    type: Date,
  })
  timestamp: Date;

  @ApiProperty({
    example: 10,
  })
  localId: number;
}
