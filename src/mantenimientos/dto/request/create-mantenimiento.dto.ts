import { BadRequestException } from '@nestjs/common';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Transform } from 'class-transformer';
import {
  IsArray,
  isArray,
  IsDateString,
  IsEnum,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsString,
  IsTimeZone,
  MaxLength,
  MinLength,
} from 'class-validator';
import { object } from 'joi';
import { MantenimientoFrecuencia } from 'src/mantenimientos/enum/mantenimiento-frecuencia.enum';
import { isInt32Array } from 'util/types';

export class CreateMantenimientoDto {
  @ApiProperty({
    example: 'Mantenimiento de luces',
    required: true,
    description: 'Nombre del mantenimiento',
  })
  @IsString()
  @IsNotEmpty()
  nombre: string;

  @ApiPropertyOptional({
    example: 'Mantenimiento necesario para evitar que las luces se fundan',
    required: false,
    description: 'Descripción del mantenimiento',
  })
  @IsString()
  @IsOptional()
  descripcion?: string;

  @ApiProperty({
    example: '1990-01-01',
    required: true,
    description: 'Fecha de inicio del mantenimiento',
  })
  @IsDateString()
  @IsNotEmpty()
  @Transform(({ value }) => {
    const [year, month, day] = value.split('-').map(Number);

    const initialDate = new Date(year, month - 1, day);

    const today = new Date();

    if (initialDate < today) {
      throw new BadRequestException(
        'La fecha de inicio del mantenimiento debe ser mayor a la fecha actual',
      );
    }

    return value;
  })
  fechaInicio: string;

  @ApiProperty({
    example: MantenimientoFrecuencia.DIARIO,
    enum: MantenimientoFrecuencia,
    enumName: 'MantenimientoFrecuencia',
    required: true,
    description: 'Frecuencia del mantenimiento',
  })
  @IsEnum(MantenimientoFrecuencia)
  @IsNotEmpty()
  frecuencia: MantenimientoFrecuencia;

  @ApiPropertyOptional({
    example: 15,
    description:
      'Intervalo del mantenimiento aplicable en frecuencia personalizada.',
  })
  @IsNumber()
  @IsOptional()
  intervalo?: number;

  @ApiPropertyOptional({
    example: [1, 2, 3, 4, 5, 6, 7],
    description: 'Dias de la semana en los que se realizará el mantenimiento.',
  })
  @IsArray()
  @Transform(({ value }) => {
    if (!value || value.length === 0) {
      throw new BadRequestException(
        'El array de dias de la semana no puede estar vacio',
      );
    }

    if (value.length > 7) {
      throw new BadRequestException(
        'El array de dias de la semana no puede tener mas de 7 elementos',
      );
    }

    value.forEach((v: number) => {
      if (typeof v !== 'number') {
        throw new BadRequestException(
          'Todos los dias de la semana deben ser numeros',
        );
      }
    });

    return value;
  })
  @IsOptional()
  diasSemana?: number[];
}
