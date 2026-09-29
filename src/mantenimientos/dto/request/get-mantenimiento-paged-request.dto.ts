import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsEnum, IsOptional } from 'class-validator';
import { PaginacionDto } from 'src/common/dtos/paginacion.dto';
import { MantenimientoFrecuencia } from 'src/mantenimientos/enum/mantenimiento-frecuencia.enum';

export class GetMantenimientoPagedRequestDto extends PaginacionDto {
  @ApiPropertyOptional({
    example: MantenimientoFrecuencia.ANUAL,
    enum: MantenimientoFrecuencia,
    required: false,
    description: 'Frecuencia del mantenimiento',
  })
  @IsOptional()
  @IsEnum(MantenimientoFrecuencia)
  frecuencia?: MantenimientoFrecuencia;
}
