import { Injectable } from '@nestjs/common';
import { TicketService } from 'src/ticket/ticket.service';
import {
  CalendarTicketDataDto,
  GetCalendarDataResponseDto,
} from './dto/response/get-calendar-data-response.dto';
import {
  CalendarTicketPreviewDataDto,
  GetCalendarPreviewResponseDto,
} from './dto/response/get-calendar-preview-response.dto';
import { plainToInstance } from 'class-transformer';
import { TicketCategories } from 'src/ticket/enum/ticket-categories.enum';

@Injectable()
export class CalendarioService {
  constructor(private readonly ticketService: TicketService) {}

  async getCalendarData(
    startDate: string,
    endDate: string,
  ): Promise<GetCalendarDataResponseDto> {
    const [tickets] = await Promise.all([
      this.ticketService.getTicketsByDateRange(startDate, endDate),
    ]);

    const correctivos = tickets.filter(
      (t) => t.categoria !== TicketCategories.PREVENTIVO,
    );

    const preventivos = tickets.filter(
      (t) => t.categoria === TicketCategories.PREVENTIVO,
    );

    return {
      tickets: plainToInstance(CalendarTicketDataDto, correctivos),
      preventivos: plainToInstance(CalendarTicketDataDto, preventivos),
    };
  }

  async getCalendarPreview(
    startDate: string,
    endDate: string,
  ): Promise<GetCalendarPreviewResponseDto> {
    const [tickets] = await Promise.all([
      this.ticketService.getCalendarTicket(startDate, endDate),
    ]);

    return {
      tickets: plainToInstance(CalendarTicketPreviewDataDto, tickets.tickets),
      preventivos: plainToInstance(
        CalendarTicketPreviewDataDto,
        tickets.preventivos,
      ),
    };
  }
}
