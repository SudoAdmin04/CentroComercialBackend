import { PaginacionResponseDto } from 'src/common/dtos/paginacion-response.dto';
import { GetContractResponseDto } from './get-contract-response.dto';

export class GetContractPagedResponseDto extends PaginacionResponseDto(
  GetContractResponseDto,
) {}
