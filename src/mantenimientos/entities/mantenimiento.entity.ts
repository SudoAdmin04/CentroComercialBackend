import { BaseCatalog } from 'src/common/entitites/base.catalog';
import { Column, Entity, JoinColumn, ManyToOne } from 'typeorm';
import { MantenimientoFrecuencia } from '../enum/mantenimiento-frecuencia.enum';
import { Usuario } from 'src/usuario/entity';

@Entity('mantenimientos_preventivos')
export class Mantenimiento extends BaseCatalog {
  @Column({ name: 'nombre', type: 'varchar', length: 100, nullable: false })
  nombre: string;

  @Column({
    name: 'descripcion',
    type: 'varchar',
    length: 255,
    nullable: true,
  })
  descripcion: string;

  @Column({
    name: 'frecuencia',
    type: 'enum',
    enum: MantenimientoFrecuencia,
    nullable: false,
  })
  frecuencia: MantenimientoFrecuencia;

  @Column({
    name: 'intervalo',
    type: 'int',
    nullable: true,
  })
  intervalo: number;

  @Column({
    name: 'dias_semana',
    type: 'int',
    array: true,
    nullable: true,
  })
  diasSemana: number[];

  @Column({
    name: 'fecha_inicio',
    type: 'date',
    nullable: false,
  })
  fechaInicio: Date;

  @Column({
    name: 'fecha_proxima_ejecucion',
    type: 'date',
    nullable: false,
  })
  fechaProximaEjecucion: Date;
}
