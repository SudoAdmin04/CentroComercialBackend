import { ApiProperty, PartialType } from '@nestjs/swagger';
import { CreateInventarioRequestDto } from './create-inventario-request.dto';
import { IsNotEmpty, IsNumber, IsOptional } from 'class-validator';

export class UpdateInventarioRequestDto {
  @ApiProperty({
    example: 1,
    description: 'Id del inventario',
    required: true,
  })
  @IsNumber()
  @IsNotEmpty()
  inventarioId: number;

  @ApiProperty({
    example: 1,
    description: 'Cantidad actual',
    required: true,
  })
  @IsNumber()
  @IsOptional()
  cantidadMinima: number;
}
