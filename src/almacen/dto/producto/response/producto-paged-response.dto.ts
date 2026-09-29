import { PaginacionResponseDto } from 'src/common/dtos/paginacion-response.dto';
import { ProductoResponseDto } from './producto-response.dto';

export class GetProductoPagedResponseDto extends PaginacionResponseDto(
  ProductoResponseDto,
) {}
