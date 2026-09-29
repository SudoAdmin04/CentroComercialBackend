import { ApiProperty } from '@nestjs/swagger';
import { Exclude, Expose, Type } from 'class-transformer';
import { TicketPriority } from 'src/ticket/enum/ticket-prioritys.enum';

@Exclude()
export class CalendarTicketDataDto {
  @ApiProperty({
    example: '2026-08-18T21:52:09.370Z',
  })
  @Expose()
  fechaCreacion: string;

  @ApiProperty({
    example: '2026-08-18T21:52:09.370Z',
  })
  @Expose()
  fechaResolucion: string;

  @ApiProperty({
    example: '5da3cf4a-2c96-49bc-abd8-548c33bdc9c3',
  })
  @Expose()
  uuid: string;

  @ApiProperty({
    example: TicketPriority.MEDIA,
  })
  @Expose()
  prioridad: TicketPriority;

  @ApiProperty({
    example: 'Limpieza en area de comedor',
  })
  @Expose()
  titulo: string;
}

export class GetCalendarDataResponseDto {
  @ApiProperty({
    type: () => [CalendarTicketDataDto],
    description: 'Lista de tickets agrupados por fecha',
  })
  @Type(() => CalendarTicketDataDto)
  @Expose()
  tickets: CalendarTicketDataDto[];

  @ApiProperty({
    type: () => [CalendarTicketDataDto],
    description: 'Lista de eventos por mantenimiento preventivo',
  })
  @Type(() => CalendarTicketDataDto)
  @Expose()
  preventivos: CalendarTicketDataDto[];
}
