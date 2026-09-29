import { DropdownFillerResponseDto } from '../dtos/dropdown-filler-response.dto';
import { PaginacionDto } from '../dtos/paginacion.dto';
import { UpdateStatusRequestDto } from '../dtos/update-status-request.dto';

export interface IBaseController<
  CreateRequestDto,
  UpdateRequestDto,
  ResponseDto,
  ResponsePaginatedDto,
> {
  create?(userId: number, request: CreateRequestDto): Promise<ResponseDto>;

  findAllDropdown?(roleId?: number): Promise<DropdownFillerResponseDto[]>;

  findAllPaginated?(request: PaginacionDto): Promise<ResponsePaginatedDto>;

  findOneById?(id: number): Promise<ResponseDto>;

  update?(
    userId: number,
    id: number,
    request: UpdateRequestDto,
  ): Promise<ResponseDto>;

  updateStatus?(
    userId: number,
    id: number,
    request: UpdateStatusRequestDto,
  ): Promise<void>;
}
