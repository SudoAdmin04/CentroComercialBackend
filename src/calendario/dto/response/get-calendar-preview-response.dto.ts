import { ApiProperty } from '@nestjs/swagger';
import { Expose, Type } from 'class-transformer';

export class CalendarTicketPreviewDataDto {
  @ApiProperty({
    example: '2022-01-01',
  })
  @Expose()
  fecha: string;

  @ApiProperty({
    example: 10,
  })
  @Expose()
  totalTickets: number;

  @ApiProperty({
    isArray: true,
    type: String,
    example: ['Local 1', 'Local 2'],
  })
  @Expose()
  locales?: string[];
}

export class GetCalendarPreviewResponseDto {
  @ApiProperty({
    type: () => [CalendarTicketPreviewDataDto],
    description: 'Lista de tickets agrupados por fecha',
  })
  @Type(() => CalendarTicketPreviewDataDto)
  @Expose()
  tickets: CalendarTicketPreviewDataDto[];

  @ApiProperty({
    type: () => [CalendarTicketPreviewDataDto],
    description: 'Lista de eventos por mantenimiento preventivo',
  })
  @Type(() => CalendarTicketPreviewDataDto)
  @Expose()
  preventivos: CalendarTicketPreviewDataDto[];
}
