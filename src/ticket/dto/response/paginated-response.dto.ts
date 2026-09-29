import { PaginacionResponseDto } from 'src/common/dtos/paginacion-response.dto';
import { TicketResponseDto } from './ticket-response.dto';

export class TicketPaginatedResponseDto extends PaginacionResponseDto(
  TicketResponseDto,
) {}
