import { PaginacionResponseDto } from 'src/common/dtos/paginacion-response.dto';
import { PlazaResponseDto } from './plaza-response.dto';

export class PlazaPaginatedResponseDto extends PaginacionResponseDto(
  PlazaResponseDto,
) {}
