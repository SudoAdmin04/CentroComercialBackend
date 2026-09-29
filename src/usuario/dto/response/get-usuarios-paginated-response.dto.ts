import { PaginacionResponseDto } from 'src/common/dtos/paginacion-response.dto';
import { GetUsuariosResponseDto } from './get-usuarios-response.dto';

export class GetUsuariosPaginatedResponseDto extends PaginacionResponseDto(
  GetUsuariosResponseDto,
) {}
