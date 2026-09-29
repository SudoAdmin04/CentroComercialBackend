import { PaginacionResponseDto } from 'src/common/dtos/paginacion-response.dto';
import { GetNotificationResponseDto } from './get-notification-response.dto';

export class GetNotificationPagedResponseDto extends PaginacionResponseDto(
  GetNotificationResponseDto,
) {}
