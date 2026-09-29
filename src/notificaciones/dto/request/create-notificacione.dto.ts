import { NotificationEntities } from 'src/notificaciones/enums/notification-entities.enum';
import { NotificationType } from 'src/notificaciones/enums/notification-types.enum';

export class CreateNotificationDto {
  title: string;
  message: string;
  type: NotificationType;
  module: NotificationEntities;
  resourceId: string | number;
  targetUsers: number[];
  userId: number;
  localId?: number;
}
