import { PaginacionResponseDto } from 'src/common/dtos/paginacion-response.dto';
import { AlmacenOrdenResponseDto } from './get-almacen-orden-response.dto';
import { ApiProperty } from '@nestjs/swagger';

export class AlmacenOrdenPagedResponseDto extends PaginacionResponseDto(
  AlmacenOrdenResponseDto,
) {
  @ApiProperty({
    type: Number,
    description: 'Número de ordenes de entrada.',
    example: 15,
  })
  ordenesEntrada: number;

  @ApiProperty({
    type: Number,
    description: 'Número de ordenes de salida.',
    example: 20,
  })
  ordenesSalida: number;

  @ApiProperty({
    type: Number,
    description: 'Número de alertas.',
    example: 0,
  })
  alertas: number;
}
