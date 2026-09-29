import { ApiProperty } from '@nestjs/swagger';
import { Transform } from 'class-transformer';
import { IsEnum, IsNotEmpty, IsNumber, IsOptional } from 'class-validator';
import { PaginacionDto } from 'src/common/dtos/paginacion.dto';
import { NotificationEntities } from 'src/notificaciones/enums/notification-entities.enum';
import { NotificationType } from 'src/notificaciones/enums/notification-types.enum';

export class GetNotificationPagedRequestDto extends PaginacionDto {
  @ApiProperty({
    example: 10,
  })
  @Transform(({ value }) => Number(value))
  @IsNotEmpty()
  @IsNumber()
  localId: number;

  @ApiProperty({
    example: NotificationType.DOCUMENTO_POR_EXPIRAR,
    required: false,
    enum: NotificationType,
  })
  @IsOptional()
  @IsEnum(NotificationType)
  tipo?: NotificationType;

  @ApiProperty({
    example: NotificationEntities.PLAZAS,
    required: false,
    enum: NotificationEntities,
  })
  @IsOptional()
  @IsEnum(NotificationEntities)
  modulo?: NotificationEntities;
}
