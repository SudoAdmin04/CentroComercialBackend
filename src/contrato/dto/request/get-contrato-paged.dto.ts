import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsBoolean, IsOptional } from 'class-validator';
import { PaginacionDto } from 'src/common/dtos/paginacion.dto';
import { Transform, Type } from 'class-transformer';
import { bool } from 'joi';

export class GetContractPagedRequest extends PaginacionDto {
  @ApiPropertyOptional({
    example: 1,
    description: 'Id del usuario',
  })
  @IsOptional()
  userId: number;

  @ApiPropertyOptional({
    example: 12,
    description: 'Id del local',
  })
  @IsOptional()
  localId: number;

  @ApiPropertyOptional({
    example: false,
    type: Boolean,
    description:
      'Indica si el contrato esta activo, si se envia null se muestran ambos activo/inactivo',
  })
  @IsOptional()
  @IsBoolean()
  @Transform(({ value }) => {
    if (value === 'true' || value === true) return true;
    if (value === 'false' || value === false) return false;
    return value;
  })
  activo?: boolean;
}
