import { PaginacionResponseDto } from 'src/common/dtos/paginacion-response.dto';
import { GetUnidadMedidaResponseDto } from './get-unidad-medida.dto';

export class GetUnidadMedidaPagedResponseDto extends PaginacionResponseDto(
  GetUnidadMedidaResponseDto,
) {}
