export interface ICalendarTicketPreview {
  fecha: string;
  totalTickets: number;
  locales?: string[];
}

export interface IGetCalendarData {
  tickets: ICalendarTicketPreview[];
  preventivos: ICalendarTicketPreview[];
}
