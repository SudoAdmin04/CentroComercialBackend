import { DropdownFillerResponseDto } from '../dtos/dropdown-filler-response.dto';
import { PaginacionDto } from '../dtos/paginacion.dto';
import { UpdateStatusRequestDto } from '../dtos/update-status-request.dto';
import { IPaginatedResponse } from './paginated-response.interface';

export interface IBaseService<T, CreateDto, UpdateDto> {
  create?(userId: number, request: CreateDto): Promise<T>;

  findAllDropdown?(roleId?: number): Promise<DropdownFillerResponseDto[]>;

  findOneById?(id: number): Promise<T>;

  findAllPaginated?(request: PaginacionDto): Promise<IPaginatedResponse<T>>;

  update?(userId: number, id: number, request: UpdateDto): Promise<T>;

  updateStatus?(
    userId: number,
    id: number,
    request: UpdateStatusRequestDto,
  ): Promise<void>;
}
