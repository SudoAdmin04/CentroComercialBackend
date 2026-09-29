import { ApiProperty } from '@nestjs/swagger';
import {
  IsNotEmpty,
  IsString,
  IsEnum,
  IsOptional,
  IsNumber,
  Min,
  IsObject,
  isNumber,
} from 'class-validator';
import { number } from 'joi';
import { Type } from 'class-transformer';
import { LocalStatus } from 'src/local/enum/status-enum';

export class CreateLocaleDto {
  @ApiProperty({
    example: 'Local 1',
    description: 'Nombre del local',
  })
  @IsNotEmpty()
  @IsString()
  nombre: string;

  @ApiProperty({
    example: 'Local 1',
    description: 'Descripcion del local',
  })
  @IsOptional()
  @IsString()
  descripcion: string;

  @ApiProperty({
    example: LocalStatus.DISPONIBLE,
    description: 'Estado del local',
    enum: LocalStatus,
  })
  @IsEnum(LocalStatus, { message: 'El estatus del local no es válido' })
  estatus: LocalStatus;

  @ApiProperty({
    example: 1,
  })
  @IsNumber()
  @IsNotEmpty()
  piso: number;

  @ApiProperty({
    example: '102-B',
    description: 'Código alfanumérico del local',
  })
  @IsNotEmpty()
  @IsString()
  codigo: string;

  @ApiProperty({
    type: number,
    format: 'float',
    example: 35000,
    description: 'Costo mensual de renta',
  })
  @Type(() => Number)
  @IsNumber(
    { maxDecimalPlaces: 2 },
    { message: 'El costo debe ser un número con máximo 2 decimales' },
  )
  @Min(0)
  costo: number;

  @ApiProperty({
    example: '220.5',
    type: number,
    format: 'float',
    description: 'Superficie en metros cuadrados del local',
  })
  @Type(() => Number)
  @IsNumber(
    { maxDecimalPlaces: 2 },
    { message: 'La superficie debe ser un número con máximo 2 decimales' },
  )
  @Min(0)
  superficie: number;

  @ApiProperty({
    example: 'Es un local hecho a medida ideal para negocios de comida',
    description: 'Observaciones sobre el local',
  })
  @IsString()
  @IsOptional()
  observaciones: string;

  @ApiProperty({
    example: 1,
    description: 'Id de la plaza a donde pertence el local',
  })
  @IsNumber()
  @IsNotEmpty()
  plazaId: number;

  @ApiProperty({
    example: {
      terraza: true,
      baños: true,
      aireAcondicionado: true,
      zonaDeDescarga: true,
      vistaAlPatio: true,
      accesibilidad: true,
      instalacionesElectricasy: true,
      instalacionesDeAgua: true,
    },
    description: 'Amenidades del local',
  })
  @IsObject()
  @IsOptional()
  amenidades?: Record<string, any>;
}
