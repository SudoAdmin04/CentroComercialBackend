import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Expose } from 'class-transformer';
import { IsNotEmpty, IsNumber, IsOptional, IsString } from 'class-validator';

export class CreateProductoRequestDto {
  @ApiProperty({
    example: 'Jabon liquido',
  })
  @IsString()
  @IsNotEmpty()
  nombre: string;

  @ApiProperty({
    example: 'Jabon utilizado para los baños de la plaza ',
  })
  @IsString()
  @IsNotEmpty()
  descripcion: string;

  @ApiProperty({
    example: 'Blumen',
  })
  @IsString()
  @IsNotEmpty()
  marca: string;

  @ApiProperty({
    example: 'Manzana',
  })
  @IsString()
  @IsNotEmpty()
  modelo: string;

  @ApiPropertyOptional({
    example: '099223',
  })
  @IsString()
  @IsOptional()
  numeroSerie: string;

  @ApiPropertyOptional({
    example: 1,
  })
  @IsNumber()
  @IsOptional()
  unidadMedidaId: number;

  @ApiProperty({
    example: 1,
  })
  @IsNumber()
  @IsNotEmpty()
  categoriaId: number;
}
