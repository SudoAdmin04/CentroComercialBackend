import { PantallaResponseDto } from './pantalla-response';
import { PaginacionResponseDto } from 'src/common/dtos/paginacion-response.dto';

export class PantallaPaginatedResponseDto extends PaginacionResponseDto(
  PantallaResponseDto,
) {}
