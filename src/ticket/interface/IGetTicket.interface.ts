import { RolesEnum } from 'src/roles/enums/roles.enum';
import { GetTicketDto } from '../dto/request/get-ticket-request.dto';

export interface IGetTicket {
  isAdmin: boolean;
  locales: number[];
  rolNombre: RolesEnum;
  userId: number;
  paginacionDto: GetTicketDto;
}
