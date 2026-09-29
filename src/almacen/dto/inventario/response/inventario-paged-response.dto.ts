import { PaginacionResponseDto } from 'src/common/dtos/paginacion-response.dto';
import { InventarioResponseDto } from './inventario-response.dto';

export class InventarioPagedResponseDto extends PaginacionResponseDto(
  InventarioResponseDto,
) {}
