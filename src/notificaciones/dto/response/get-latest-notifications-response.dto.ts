import { ApiProperty } from '@nestjs/swagger';
import { GetNotificationResponseDto } from './get-notification-response.dto';

export class GetLatestNotificationsResponseDto {
  @ApiProperty({
    example: 10,
  })
  sinLeer: number;

  @ApiProperty({
    type: () => [GetNotificationResponseDto],
  })
  notificaciones: GetNotificationResponseDto[];
}
