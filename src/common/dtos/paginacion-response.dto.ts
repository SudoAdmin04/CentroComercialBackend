// paginacion-response.dto.ts
import { Type } from '@nestjs/common';
import { ApiProperty } from '@nestjs/swagger';
import { Expose, Type as ClassTransformerType } from 'class-transformer';

export function PaginacionResponseDto<T>(ItemDto: Type<T>): Type<any> {
  class PaginatedResponse {
    @ApiProperty({ example: 10, description: 'Total de registros' })
    @Expose()
    total: number;

    @ApiProperty({
      type: () => [ItemDto],
      description: 'Lista de elementos paginados',
    })
    @Expose()
    @ClassTransformerType(() => ItemDto)
    data: T[];
  }

  return PaginatedResponse;
}
