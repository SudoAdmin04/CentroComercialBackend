import { PaginacionResponseDto } from 'src/common/dtos/paginacion-response.dto';
import { LocalesGetResponseDto } from './locales-response.dto';

export class LocalPaginatedResponseDto extends PaginacionResponseDto(
  LocalesGetResponseDto,
) {}
