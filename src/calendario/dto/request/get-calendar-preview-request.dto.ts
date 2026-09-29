import { ApiProperty } from '@nestjs/swagger';
import { IsDateString } from 'class-validator';

export class GetCalendarPreviewRequestDto {
  @ApiProperty({
    description: 'Fecha inicial del calendario',
    required: true,
    example: '1990-01-01',
  })
  @IsDateString()
  fechaInicio: string;

  @ApiProperty({
    description: 'Fecha final del calendario',
    required: true,
    example: '2025-12-31',
  })
  @IsDateString()
  fechaFin: string;
}
