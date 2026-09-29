import { ApiProperty } from '@nestjs/swagger';
import { Expose, Type } from 'class-transformer';

export class PantallaPadreDto {
  @ApiProperty({
    example: 1,
  })
  @Expose()
  id: number;

  @ApiProperty({
    example: 'Pantalla test',
  })
  @Expose()
  nombre: string;

  @ApiProperty({
    example: '/test',
  })
  @Expose()
  ruta: string;
}

@Expose()
export class PantallaResponseDto {
  @ApiProperty({
    example: 1,
  })
  @Expose()
  id: number;

  @ApiProperty({
    example: 'Pantalla test',
  })
  @Expose()
  nombre: string;

  @ApiProperty({
    example: '/ejemplo',
  })
  @Expose()
  ruta: string;

  @ApiProperty({
    example: 'mdi-ejemplo',
  })
  @Expose()
  icono: string;

  @ApiProperty({
    example: 1,
  })
  @Expose()
  orden: number;

  @ApiProperty({
    type: () => PantallaPadreDto,
  })
  @Type(() => PantallaPadreDto)
  @Expose()
  padre?: PantallaPadreDto;

  @ApiProperty({
    example: 'string',
  })
  @Expose()
  subMenu: string;

  @ApiProperty({
    example: true,
  })
  @Expose()
  activo: boolean;
}
