import { NotificationEntities } from 'src/notificaciones/enums/notification-entities.enum';
import { NotificationType } from 'src/notificaciones/enums/notification-types.enum';

export class NotificationEventDto {
  constructor(
    public readonly resourceId: number | string,
    public readonly emitterUserId: number,
    public readonly type: NotificationType,
    public readonly module: NotificationEntities,
    public readonly message: string,
    public readonly targetUsers: number[],
    public readonly localId?: number,
  ) {}
}
