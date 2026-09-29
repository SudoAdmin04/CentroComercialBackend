import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsNotEmpty, IsNumber, IsOptional, IsString } from 'class-validator';

export class CreateAlmacenRequestDto {
  @ApiProperty({
    example: 10,
    description: 'Id de la plaza donde se ubica el almacén',
  })
  @IsNotEmpty()
  @IsNumber()
  plazaId: number;

  @ApiProperty({
    example: 'Almacén frío',
    description: 'Nombre clave del almacén',
  })
  @IsNotEmpty()
  @IsString()
  nombre: string;

  @ApiPropertyOptional({
    example: 'Camara donde se resguardan productos perecederos',
    description: 'Descripcion breve de la funcion de este almacen',
  })
  @IsOptional()
  @IsString()
  descripcion?: string;
}
