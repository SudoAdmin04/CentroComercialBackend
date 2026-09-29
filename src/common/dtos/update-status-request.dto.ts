import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty } from 'class-validator';

export class UpdateStatusRequestDto {
  @ApiProperty({
    example: true,
  })
  @IsNotEmpty()
  activo: boolean;
}
