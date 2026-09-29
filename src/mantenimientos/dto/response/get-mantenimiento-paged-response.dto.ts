import { PaginacionResponseDto } from 'src/common/dtos/paginacion-response.dto';
import { MantenimientoResponseDto } from './mantenimiento-response.dto';

export class GetMantenimientoPagedResponseDto extends PaginacionResponseDto(
  MantenimientoResponseDto,
) {}
