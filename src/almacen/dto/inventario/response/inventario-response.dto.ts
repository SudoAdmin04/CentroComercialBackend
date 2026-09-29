import { ApiProperty } from '@nestjs/swagger';
import { Expose, Type } from 'class-transformer';

export class InventarioAlmacenDto {
  @ApiProperty({
    example: 1,
  })
  @Expose()
  id: number;

  @ApiProperty({
    example: 'Cuarto frio',
  })
  @Expose()
  nombre: string;
}

export class InventarioProductoCategoriaDto {
  @ApiProperty({
    example: 'Seguridad',
  })
  @Expose()
  nombre: string;
}

export class InventarioUnidadMedidaDto {
  @ApiProperty({
    example: 'Litros',
  })
  @Expose()
  nombre: string;
}

export class InventarioProductoDto {
  @ApiProperty({
    example: 1,
  })
  @Expose()
  id: number;

  @ApiProperty({
    example: 'Jabon liquido',
  })
  @Expose()
  nombre: string;

  @ApiProperty({
    example: 'Jabon liquido',
  })
  @Expose()
  descripcion: string;

  @ApiProperty({
    example: '999203-988313-aaad',
  })
  @Expose()
  numeroSerie: string;

  @ApiProperty({
    example: 'Samsung',
  })
  @Expose()
  marca: string;

  @ApiProperty({
    type: () => InventarioUnidadMedidaDto,
  })
  @Type(() => InventarioUnidadMedidaDto)
  @Expose()
  unidadMedida: InventarioUnidadMedidaDto;

  @ApiProperty({
    type: () => InventarioProductoCategoriaDto,
  })
  @Type(() => InventarioProductoCategoriaDto)
  @Expose()
  categoria: InventarioProductoCategoriaDto;
}

export class InventarioResponseDto {
  @ApiProperty({
    example: 1,
  })
  @Expose()
  id: number;

  @ApiProperty({
    example: 15,
  })
  @Expose()
  cantidad: number;

  @ApiProperty({
    example: 15,
  })
  @Expose()
  cantidadMinima: number;

  @ApiProperty({
    type: () => InventarioAlmacenDto,
  })
  @Type(() => InventarioAlmacenDto)
  @Expose()
  almacen: InventarioAlmacenDto;

  @ApiProperty({
    type: () => InventarioProductoDto,
  })
  @Type(() => InventarioProductoDto)
  @Expose()
  producto: InventarioProductoDto;
}
