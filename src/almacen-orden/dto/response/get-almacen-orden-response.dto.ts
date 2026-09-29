import { ApiProperty } from '@nestjs/swagger';
import { Expose, Transform, Type } from 'class-transformer';
import { AlmacenOrdenStatus } from 'src/almacen-orden/enum/almacen-orden-status.enum';
import { AlmacenOrdenType } from 'src/almacen-orden/enum/almacen-orden-types.enum';
import { AlmacenOrdenAlmacenDataDto } from './create-almacen-orden-response.dto';

class AlmacenOrdenUsuarioDataDto {
  @ApiProperty({
    example: 1,
    description: 'Id del usuario que solicitó/autorizós',
  })
  @Expose()
  id: number;

  @ApiProperty({
    example: 'Juan',
    description: 'Nombre del usuario que solicitó/autorizó ',
  })
  @Expose()
  nombreUsuario: string;
}

class AlmacenOrdenProductoDtaDto {
  @ApiProperty({
    example: 1,
    description: 'Id del producto incluido en la orden',
  })
  @Expose()
  id: number;

  @ApiProperty({
    example: 'Pza',
    description: 'Unidad de medida del producto',
  })
  @Expose()
  nombre: string;

  @ApiProperty({
    example: 'Litros',
    description: 'Unidad de medida del producto',
  })
  @Expose()
  unidadMedida: string;

  @ApiProperty({
    example: 100,
    description: 'Cantidad solicitada de un producto',
  })
  @Expose()
  @Transform(({ value }) => Number(value))
  cantidad: number;

  @ApiProperty({
    example: 1000,
    description: 'Costo unitario de cada producto',
  })
  @Expose()
  @Transform(({ value }) => Number(value))
  costoUnitario: number | null;

  @ApiProperty({
    example: 2000,
    description: 'Subtotal de cada producto',
  })
  @Expose()
  @Transform(({ value }) => Number(value))
  subtotal: number | null;
}

export class AlmacenOrdenResponseDto {
  @ApiProperty({
    example: 1,
    description: 'Id de la orden',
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
    example: AlmacenOrdenType.ENTRADA,
    description: 'Tipo de orden',
  })
  @Expose()
  tipo: AlmacenOrdenType;

  @ApiProperty({
    example: AlmacenOrdenStatus.CANCELADA,
    description: 'Estatus de la orden',
  })
  @Expose()
  estatus: AlmacenOrdenStatus;

  @ApiProperty({
    example: 1500,
    description: 'Monto total de la orden',
  })
  @Transform(({ value }) => Number(value))
  @Expose()
  montoTotal: number | null;

  @ApiProperty({
    example: 'Se solicita priorizar entrega en almacen 10',
    description: 'Comentarios adicionales de la orden',
  })
  @Expose()
  observaciones: string | null;

  @ApiProperty({
    example: '2026-09-02T19:30:25Z',
    description: 'Fecha de creacion de la orden',
  })
  @Expose()
  fechaCreacion: string;

  @ApiProperty({
    example: '2026-09-02T19:30:25Z',
    description: 'Fecha de creacion de la orden',
  })
  @Expose()
  fechaActualizacion: string;

  @ApiProperty({
    type: () => AlmacenOrdenUsuarioDataDto,
  })
  @Type(() => AlmacenOrdenUsuarioDataDto)
  @Expose({ name: 'usuario' })
  solicitante: AlmacenOrdenUsuarioDataDto;

  @ApiProperty({
    type: () => AlmacenOrdenUsuarioDataDto,
  })
  @Type(() => AlmacenOrdenUsuarioDataDto)
  @Expose({ name: 'usuarioAutoriza' })
  autoriza: AlmacenOrdenUsuarioDataDto | null;

  @ApiProperty({
    type: () => AlmacenOrdenAlmacenDataDto,
  })
  @Type(() => AlmacenOrdenAlmacenDataDto)
  @Expose()
  almacen: AlmacenOrdenAlmacenDataDto;

  @ApiProperty({
    type: () => [AlmacenOrdenProductoDtaDto],
  })
  @Type(() => AlmacenOrdenProductoDtaDto)
  @Expose()
  productos: AlmacenOrdenProductoDtaDto[];
}
