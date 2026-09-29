import { PaginacionResponseDto } from 'src/common/dtos/paginacion-response.dto';
import { GetAlmacenResponseDto } from './get-almacen.dto';

export class GetAlmacenPagedResponseDto extends PaginacionResponseDto(
  GetAlmacenResponseDto,
) {}
