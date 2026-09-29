import { ApiProperty } from '@nestjs/swagger';
import { Expose, Type } from 'class-transformer';

export class AlmacenPlazaResponseDto {
  @ApiProperty({
    example: 1,
  })
  @Expose()
  id: number;

  @ApiProperty({
    example: 'Nombre de la plaza',
  })
  @Expose()
  nombre: string;
}

export class CreateAlmacenResponseDto {
  @ApiProperty({
    example: 1,
  })
  @Expose()
  id: number;

  @ApiProperty({
    example: 'Nombre clave',
  })
  @Expose()
  nombre: string;

  @ApiProperty({
    example: 'Almacen para productos valiosos',
  })
  @Expose()
  descripcion: string;

  @ApiProperty({
    example: true,
  })
  @Expose()
  activo: true;

  @ApiProperty({
    type: AlmacenPlazaResponseDto,
  })
  @Type(() => AlmacenPlazaResponseDto)
  @Expose()
  plaza: AlmacenPlazaResponseDto;
}
