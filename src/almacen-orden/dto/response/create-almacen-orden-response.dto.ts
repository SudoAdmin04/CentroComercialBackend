import { ApiProperty } from '@nestjs/swagger';
import { Expose, Transform, Type } from 'class-transformer';
import { AlmacenOrdenStatus } from 'src/almacen-orden/enum/almacen-orden-status.enum';

export class AlmacenOrdenAlmacenDataDto {
  @ApiProperty({
    example: 1,
    description: 'Id del almacen donde se creo la orden',
  })
  @Expose()
  id: number;

  @ApiProperty({
    example: 'Cuarto frio',
    description: 'Nombre del almacen donde se creo la orden',
  })
  @Expose()
  nombre: string;
}

export class CreateAlmacenOrdenResponseDto {
  @ApiProperty({
    example: 1,
    description: 'Id de la orden creada',
  })
  @Expose()
  id: number;

  @ApiProperty({
    example: 'AO-20260101125939',
    description: 'Folio de la orden',
  })
  @Expose()
  folio: string;

  @ApiProperty({
    example: AlmacenOrdenStatus.PENDIENTE,
    description: 'Estatus actual de la orden creada',
  })
  @Expose()
  estatus: AlmacenOrdenStatus;

  @ApiProperty({
    example: 'Orden creada a medida que el stock fue bajando',
    description: 'Observaciones de la orden',
  })
  @Expose()
  observaciones?: string;

  @ApiProperty({
    example: 1000.0,
    description: 'Monto total de la orden',
  })
  @Transform(({ value }) => Number(value))
  @Expose()
  montoTotal?: number;

  @ApiProperty({
    type: () => AlmacenOrdenAlmacenDataDto,
    description: 'Datos del almacen donde se creo la orden',
  })
  @Type(() => AlmacenOrdenAlmacenDataDto)
  @Expose()
  almacen: AlmacenOrdenAlmacenDataDto;
}
