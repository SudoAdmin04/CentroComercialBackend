import { ApiProperty } from '@nestjs/swagger';
import { Expose, Type } from 'class-transformer';

export class TicketsByDate {
  @ApiProperty({
    example: '2022-01-01',
  })
  @Expose()
  fecha: string;

  @ApiProperty({
    example: 10,
  })
  @Expose({ name: 'totaltickets' })
  totalTickets: number;

  @ApiProperty({
    isArray: true,
    example: ['Local 1', 'Local 2'],
  })
  @Expose()
  locales: string[];
}

export class GetCalendarTicketResponseDto {
  @ApiProperty({
    isArray: true,
    type: () => TicketsByDate,
    description: 'Lista de tickets agrupados por fecha',
  })
  @Type(() => TicketsByDate)
  @Expose()
  tickets: TicketsByDate[];
}
