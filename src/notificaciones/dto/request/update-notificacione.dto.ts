import { PartialType } from '@nestjs/swagger';
import { CreateNotificationDto } from './create-notificacione.dto';

export class UpdateNotificacionDto extends PartialType(CreateNotificationDto) {}
