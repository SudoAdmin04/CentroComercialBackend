import { ApiProperty } from '@nestjs/swagger';
import { Type } from 'class-transformer';

export class DropdownFillerResponseDto {
  @ApiProperty({
    example: 1,
  })
  id: number;

  @ApiProperty({
    example: 'Label de ejemplo',
  })
  label: string;
}
