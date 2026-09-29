import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsNumber } from 'class-validator';

export class CreateInventarioRequestDto {
  @ApiProperty({
    example: 1,
  })
  @IsNumber()
  @IsNotEmpty()
  productoId: number;

  @ApiProperty({
    example: 25,
  })
  @IsNumber()
  @IsNotEmpty()
  cantidadMinima: number;

  @ApiProperty({
    example: 1,
  })
  @IsNumber()
  @IsNotEmpty()
  cantidadActual: number;
}
