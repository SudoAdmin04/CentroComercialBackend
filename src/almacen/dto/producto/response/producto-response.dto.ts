import { ApiProperty } from '@nestjs/swagger';
import { Expose, Type } from 'class-transformer';

export class ProductoUnidadMedidaDto {
  @ApiProperty({
    example: 1,
  })
  @Expose()
  id: number;

  @ApiProperty({
    example: 'Litro',
  })
  @Expose()
  nombre: string;
}

export class ProductoCategoriaDto {
  @ApiProperty({
    example: 1,
  })
  @Expose()
  id: number;

  @ApiProperty({
    example: 'nombre',
  })
  @Expose()
  nombre: string;
}

export class ProductoResponseDto {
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
    example: 'Jabon utilizado para los baños de la plaza ',
  })
  @Expose()
  descripcion: string;

  @ApiProperty({
    example: 'Blumen',
  })
  @Expose()
  marca: string;

  @ApiProperty({
    example: true,
  })
  @Expose()
  activo: boolean;

  @ApiProperty({
    example: 'Manzana',
  })
  @Expose()
  modelo: string;

  @ApiProperty({
    example: '099223',
  })
  @Expose()
  numeroSerie: string;

  @ApiProperty({
    type: () => ProductoUnidadMedidaDto,
  })
  @Expose()
  @Type(() => ProductoUnidadMedidaDto)
  unidadMedida: ProductoUnidadMedidaDto;

  @ApiProperty({
    type: () => ProductoCategoriaDto,
  })
  @Type(() => ProductoCategoriaDto)
  @Expose()
  categoria: ProductoCategoriaDto;
}
