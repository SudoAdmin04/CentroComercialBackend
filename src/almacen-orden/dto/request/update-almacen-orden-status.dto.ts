import { ApiProperty } from '@nestjs/swagger';
import { IsEnum, IsNotEmpty } from 'class-validator';
import { AlmacenOrdenStatus } from 'src/almacen-orden/enum/almacen-orden-status.enum';

export class UpdateAlmacenOrdenStatusRequestDto {
  @ApiProperty({
    example: AlmacenOrdenStatus.CANCELADA,
    enum: AlmacenOrdenStatus,
    enumName: 'AlmacenOrdenStatus',
    description: 'Estatus nuevo de la orden',
  })
  @IsNotEmpty()
  @IsEnum(AlmacenOrdenStatus)
  estatus: AlmacenOrdenStatus;
}
