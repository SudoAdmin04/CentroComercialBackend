import { ApiProperty } from '@nestjs/swagger';
import { IsDateString, IsNotEmpty, IsNumber, IsString } from 'class-validator';

export class CreatePlazaDto {
  @ApiProperty({
    example: 'Aura Ixtapaluca',
    description: 'Nombre de la plaza',
  })
  @IsString()
  @IsNotEmpty()
  nombre: string;

  @ApiProperty({
    example: 'Av. Principal #123',
    description: 'Calle de la plaza',
  })
  @IsString()
  @IsNotEmpty()
  calle: string;

  @ApiProperty({
    example: 'Colonia Centro',
    description: 'Colonia de la plaza',
  })
  @IsString()
  @IsNotEmpty()
  colonia: string;

  @ApiProperty({
    example: 'Nuevo Leon',
    description: 'Estado de la plaza',
  })
  @IsString()
  @IsNotEmpty()
  estado: string;

  @ApiProperty({
    example: 'Monterrey',
    description: 'Ciudad de la plaza',
  })
  @IsString()
  @IsNotEmpty()
  ciudad: string;

  @ApiProperty({
    example: '5555555555',
    description: 'Telefono de la plaza',
  })
  @IsString()
  @IsNotEmpty()
  telefono: string;

  @ApiProperty({
    example: '12345',
    description: 'Codigo postal de la plaza',
  })
  @IsString()
  @IsNotEmpty()
  cp: string;

  @ApiProperty({
    example: '12',
    description: 'Numero de locales de la plaza',
  })
  @IsNumber()
  @IsNotEmpty()
  numeroLocales: number;

  @ApiProperty({
    example: '2022-01-01',
    description: 'Fecha de inauguracion de la plaza',
    type: String,
    format: 'date',
  })
  @IsDateString()
  @IsNotEmpty()
  fechaInauguracion: string;
}
