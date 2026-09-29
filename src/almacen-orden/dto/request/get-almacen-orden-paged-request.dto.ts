import { ApiPropertyOptional } from '@nestjs/swagger';
import { Transform } from 'class-transformer';
import { IsEnum, IsNumber, IsOptional } from 'class-validator';
import { AlmacenOrdenStatus } from 'src/almacen-orden/enum/almacen-orden-status.enum';
import { AlmacenOrdenType } from 'src/almacen-orden/enum/almacen-orden-types.enum';
import { PaginacionDto } from 'src/common/dtos/paginacion.dto';

export class GetAlmacenOrdenPagedRequestDto extends PaginacionDto {
  @ApiPropertyOptional({
    example: AlmacenOrdenType.ENTRADA,
    description: 'Tipo de orden para filtrar',
    enum: AlmacenOrdenType,
    enumName: 'AlmacenOrdenType',
  })
  @IsEnum(AlmacenOrdenType)
  @IsOptional()
  tipo?: AlmacenOrdenType;

  @ApiPropertyOptional({
    example: AlmacenOrdenStatus.CANCELADA,
    description: 'Estatus de la orden para filtrar',
    enum: AlmacenOrdenStatus,
    enumName: 'AlmacenOrdenStatus',
  })
  @IsEnum(AlmacenOrdenStatus)
  @IsOptional()
  estatus?: AlmacenOrdenStatus;

  @ApiPropertyOptional({
    example: 1,
    description: 'Id del usuario que autorizo una orden',
  })
  @IsNumber()
  @Transform(({ value }) => Number(value))
  @IsOptional()
  autorizadoId?: number;

  @ApiPropertyOptional({
    example: 1,
    description: 'Id del almacen para filtrar',
  })
  @IsNumber()
  @Transform(({ value }) => Number(value))
  @IsOptional()
  almacenId?: number;
}
