import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Transform } from 'class-transformer';
import { isNumber, IsNumber, IsOptional, IsString } from 'class-validator';
import { PaginacionDto } from 'src/common/dtos/paginacion.dto';

export class InventarioPagedRequestDto extends PaginacionDto {
  @ApiPropertyOptional({
    example: 1,
    description: 'Id para filtrar por la categoria del producto',
  })
  @IsOptional()
  @IsNumber()
  @Transform(({ value }) => Number(value))
  categoriaId?: number;

  @ApiPropertyOptional({
    example: 1,
    description: 'Id para filtrar por la unidad de medida del producto',
  })
  @IsOptional()
  @IsNumber()
  @Transform(({ value }) => Number(value))
  unidadMedidaId?: number;
}
