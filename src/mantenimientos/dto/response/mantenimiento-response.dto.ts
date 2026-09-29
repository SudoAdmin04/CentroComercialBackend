import { ApiProperty } from '@nestjs/swagger';
import { Exclude, Expose, Type } from 'class-transformer';
import { MantenimientoFrecuencia } from 'src/mantenimientos/enum/mantenimiento-frecuencia.enum';

export class MantenimientoResponseDto {
  @ApiProperty({
    example: 1,
    description: 'Id del mantenimiento creado',
  })
  @Expose()
  id: number;

  @ApiProperty({
    example: 'Mantenimiento preventivo',
    description: 'Nombre del mantenimiento creado',
  })
  @Expose()
  nombre: string;

  @ApiProperty({
    example: 'Mantenimiento necesario para evitar que las luces se fundan',
    description: 'Descripción del mantenimiento creado',
  })
  @Expose()
  descripcion: string;

  @ApiProperty({
    example: true,
    description: 'Indica si el mantenimiento está activo',
  })
  @Expose()
  activo: boolean;

  @ApiProperty({
    example: MantenimientoFrecuencia.DIARIO,
    enum: MantenimientoFrecuencia,
    enumName: 'MantenimientoFrecuencia',
    description: 'Frecuencia del mantenimiento creado',
  })
  @Expose()
  frecuencia: MantenimientoFrecuencia;

  @ApiProperty({
    example: 15,
    description: 'Intervalo del mantenimiento creado',
  })
  @Expose()
  intervalo?: number;

  @ApiProperty({
    example: [1, 2, 3, 4, 5, 6, 7],
    description: 'Dias de la semana en los que se realizará el mantenimiento',
  })
  @Expose()
  diasSemana?: number[];

  @ApiProperty({
    example: '2022-01-01',
    description: 'Fecha de inicio del mantenimiento',
  })
  @Expose()
  fechaInicio: Date;

  @ApiProperty({
    example: '2022-01-01',
    description: 'Fecha proxima de ejecucion del mantenimiento',
  })
  @Expose()
  fechaProximaEjecucion: Date;
}
