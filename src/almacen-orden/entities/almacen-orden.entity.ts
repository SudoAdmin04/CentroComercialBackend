import { BaseCatalog } from 'src/common/entitites/base.catalog';
import { Usuario } from 'src/usuario/entity';
import { Column, Entity, JoinColumn, ManyToOne, OneToMany } from 'typeorm';
import { AlmacenOrdenType } from '../enum/almacen-orden-types.enum';
import { AlmacenOrdenStatus } from '../enum/almacen-orden-status.enum';
import { Almacen } from 'src/almacen/entities/almacen.entity';
import { AlmacenOrdenDetalle } from './almacen-orden-detalle.entity';

@Entity('almacen_ordenes')
export class AlmacenOrden extends BaseCatalog {
  @Column({ name: 'autoriza_id', type: 'int', nullable: true, default: null })
  autorizaId?: number;

  @Column({ name: 'folio', type: 'varchar' })
  folio: string;

  @Column({ type: 'enum', enum: AlmacenOrdenType })
  tipo: AlmacenOrdenType;

  @Column({
    type: 'enum',
    enum: AlmacenOrdenStatus,
    default: AlmacenOrdenStatus.PENDIENTE,
  })
  estatus: AlmacenOrdenStatus;

  @Column({ name: 'almacen_id', type: 'int' })
  almacenId: number;

  @Column({
    name: 'monto_total',
    type: 'decimal',
    precision: 12,
    scale: 2,
    default: 0,
    nullable: true,
  })
  montoTotal?: number;

  @Column({
    name: 'observaciones',
    type: 'text',
    nullable: true,
  })
  observaciones?: string;

  @ManyToOne(() => Almacen)
  @JoinColumn({ name: 'almacen_id' })
  almacen: Almacen;

  @ManyToOne(() => Usuario)
  @JoinColumn({ name: 'autoriza_id' })
  usuarioAutoriza: Usuario;

  @OneToMany(() => AlmacenOrdenDetalle, (detalle) => detalle.almacenOrden, {
    cascade: true,
  })
  detalles: AlmacenOrdenDetalle[];
}
