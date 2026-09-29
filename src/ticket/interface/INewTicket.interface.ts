import { CreateTicketDto } from '../dto/request/create-ticket-request.dto';

export interface INewTicket {
  userId: number;
  data: CreateTicketDto;
  imagePaths?: string[];
}
