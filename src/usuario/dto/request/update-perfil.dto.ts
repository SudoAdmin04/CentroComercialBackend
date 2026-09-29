import { IsDateString, IsOptional, IsString } from 'class-validator';
import { ApiPropertyOptional } from '@nestjs/swagger';
export class UpdatePerfilDto {
  @ApiPropertyOptional({
    description: 'Nombre de pila del usuario',
    example: 'Juan',
  })
  @IsString()
  @IsOptional()
  nombre: string;

  @ApiPropertyOptional({
    description: 'Apellido paterno del usuario',
    example: 'Pérez',
  })
  @IsString()
  @IsOptional()
  apellidoPaterno: string;

  @ApiPropertyOptional({
    description: 'Apellido materno del usuario',
    example: 'Gómez',
  })
  @IsString()
  @IsOptional()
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
