import { ApiProperty } from '@nestjs/swagger';
import { Expose } from 'class-transformer';

export class PlazaResponseDto {
  @ApiProperty({
    example: 1,
    description: 'Id de la plaza',
    nullable: false,
  })
  @Expose()
  id: number;

  @ApiProperty({
    example: 'Plaza Galerias',
    description: 'Nombre de la plaza',
  })
  @Expose()
  nombre: string;

  @ApiProperty({
    example: 'Av. Fleteros #123',
    description: 'Direccion de la plaza',
  })
  @Expose()
  calle: string;

  @ApiProperty({
    example: 'Monterrey centro',
    description: 'Colonia de la plaza comercial',
    nullable: false,
  })
  @Expose()
  colonia: string;

  @ApiProperty({
    example: 'Nuevo Leon',
    description: 'Estado de la plaza',
    nullable: false,
  })
  @Expose()
  estado: string;

  @ApiProperty({
    example: 'Monterrey',
    description: 'Ciudad de la plaza',
    nullable: false,
  })
  @Expose()
  ciudad: string;

  @ApiProperty({
    example: '5555555555',
    description: 'Telefono de la plaza',
  })
  @Expose()
  telefono: string;

  @ApiProperty({
    example: '56882',
    description: 'Codigo postal de la plaza comercial',
    nullable: false,
  })
  @Expose()
  cp: string;

  @ApiProperty({
    example: 12,
    description: 'Numero de locales de la plaza comercial',
    nullable: false,
  })
  @Expose()
  numeroLocales: number;

  @ApiProperty({
    example: true,
    description: 'Activo o inactivo de la plaza',
    nullable: false,
  })
  @Expose()
  activo: boolean;

  @ApiProperty({
    example: '15/05/1990',
    description: 'Fecha de inauguracion de la plaza comercial',
    nullable: false,
  })
  @Expose()
  fechaInauguracion: Date;
}
