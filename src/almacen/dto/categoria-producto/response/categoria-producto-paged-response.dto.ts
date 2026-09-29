import { PaginacionResponseDto } from 'src/common/dtos/paginacion-response.dto';
import { CategoriaProductoResponseDto } from './categoria-producto-response.dto';

export class CategoriaProductoPagedResponseDto extends PaginacionResponseDto(
  CategoriaProductoResponseDto,
) {}
