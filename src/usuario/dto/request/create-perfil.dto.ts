import {
  IsDateString,
  IsNotEmpty,
  IsOptional,
  IsString,
} from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreatePerfilDto {
  @ApiProperty({
    description: 'Nombre de pila del usuario',
    example: 'Juan',
  })
  @IsString()
  @IsNotEmpty()
  nombre: string;

  @ApiProperty({
    description: 'Apellido paterno del usuario',
    example: 'Pérez',
  })
  @IsString()
  @IsNotEmpty()
  apellidoPaterno: string;

  @ApiProperty({
    description: 'Apellido materno del usuario',
    example: 'Gómez',
  })
  @IsString()
  @IsNotEmpty()
  apellidoMaterno: string;

  @ApiPropertyOptional({
    description: 'Género del usuario',
    example: 'M',
  })
  @IsString()
  @IsOptional()
  genero?: string;

  @ApiPropertyOptional({
    description: 'Fecha de nacimiento',
    example: '1990-01-01',
    type: String,
    format: 'date',
  })
  @IsDateString()
  @IsOptional()
  fechaNacimiento?: string;
}
