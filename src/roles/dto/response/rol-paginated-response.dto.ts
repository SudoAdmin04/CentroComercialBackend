import { PaginacionResponseDto } from 'src/common/dtos/paginacion-response.dto';
import { RolResponseDto } from './rol-response.dto';

export class RolPaginatedResponseDto extends PaginacionResponseDto(
  RolResponseDto,
) {}
