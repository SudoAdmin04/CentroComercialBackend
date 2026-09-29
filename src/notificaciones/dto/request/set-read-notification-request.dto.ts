import { ApiProperty } from '@nestjs/swagger';
import { IsArray, IsNotEmpty } from 'class-validator';

export class SetReadNotification {
  @ApiProperty({
    required: true,
    example: [1, 2, 3, 4],
    isArray: true,
  })
  @IsNotEmpty()
  @IsArray()
  notificaciones: number[];
}
