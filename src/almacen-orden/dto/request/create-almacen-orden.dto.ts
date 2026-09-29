import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import {
  IsArray,
  IsEnum,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsString,
  Length,
  ValidateNested,
} from 'class-validator';
import { AlmacenOrdenType } from 'src/almacen-orden/enum/almacen-orden-types.enum';

export class AlmacenOrdenDetalleDto {
  @ApiProperty({
    example: 1,
    description: 'Id del producto a agregar a la orden',
  })
  @IsNumber()
  @IsNotEmpty()
  productoId: number;

  @ApiProperty({
    example: 10,
    description: 'Cantidad del producto',
  })
  @IsNumber()
  @IsNotEmpty()
  cantidad: number;

  @ApiPropertyOptional({
    example: 1000.0,
    description: 'Costo unitario del producto',
  })
  @IsNumber()
  @IsNotEmpty()
  costoUnitario: number;
}

export class CreateAlmacenOrdenRequestDto {
  @ApiProperty({
    example: 1,
    description: 'Id del almacen al que pertenece la orden',
  })
  @IsNumber()
  @IsNotEmpty()
  almacenId: number;

  @ApiProperty({
    example: AlmacenOrdenType.ENTRADA,
    enum: AlmacenOrdenType,
    enumName: 'AlmacenOrdenType',
    required: true,
  })
  @IsEnum(AlmacenOrdenType)
  tipo: AlmacenOrdenType;

  @ApiPropertyOptional({
    example: 'Orden creada a medida que el stock fue bajando',
    description: 'Observaciones de la orden',
  })
  @IsString()
  @IsOptional()
  observaciones?: string;

  @ApiProperty({
    type: () => [AlmacenOrdenDetalleDto],
    description: 'Detalles de la orden',
  })
  @Type(() => AlmacenOrdenDetalleDto)
  @IsArray()
  @IsNotEmpty()
  @ValidateNested({ each: true })
  detalles: AlmacenOrdenDetalleDto[];
}
