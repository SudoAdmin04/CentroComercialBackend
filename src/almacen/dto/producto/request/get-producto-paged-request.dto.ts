import { ApiPropertyOptional } from '@nestjs/swagger';
import { Transform } from 'class-transformer';
import { IsNumber, IsOptional } from 'class-validator';
import { PaginacionDto } from 'src/common/dtos/paginacion.dto';

export class GetProductoPagedRequestDto extends PaginacionDto {
  @ApiPropertyOptional({
    example: 1,
    description: 'Id de la categoria para filtrar productos',
  })
  @IsNumber()
  @IsOptional()
  @Transform(({ value }) => Number(value))
  categoriaId?: number;

  @ApiPropertyOptional({
    example: 1,
    description: 'Id de la unidad de medida para filtrar productos',
  })
  @IsNumber()
  @IsOptional()
  @Transform(({ value }) => Number(value))
  unidadMedidaId?: number;
}
