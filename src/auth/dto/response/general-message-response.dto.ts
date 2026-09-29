import { ApiProperty } from '@nestjs/swagger';

export class GeneralMessageResponseDto {
  @ApiProperty({
    example: 'Mensaje personalizado de ejemplo',
  })
  message: string;
}
