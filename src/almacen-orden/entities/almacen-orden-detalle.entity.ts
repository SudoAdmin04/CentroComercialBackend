import { BaseCatalog } from 'src/common/entitites/base.catalog';
import { Column, Entity, JoinColumn, ManyToOne, OneToMany } from 'typeorm';
import { AlmacenOrden } from './almacen-orden.entity';
import { Producto } from 'src/almacen/entities/producto.entity';

@Entity('almacen_ordenes_detalle')
export class AlmacenOrdenDetalle extends BaseCatalog {
  @Column({
    name: 'orden_id',
    type: 'int',
    nullable: false,
  })
  ordenId: number;

  @Column({
    name: 'producto_id',
    type: 'int',
    nullable: false,
  })
  productoId: number;

  @Column({
    name: 'cantidad',
    type: 'int',
    nullable: false,
  })
  cantidad: number;

  @Column({
    name: 'costo_unitario',
    type: 'decimal',
    precision: 12,
    scale: 2,
    nullable: false,
  })
  costoUnitario: number;

  @Column({
    name: 'subtotal',
    type: 'decimal',
    precision: 12,
    scale: 2,
    nullable: false,
  })
  subtotal: number;

  @ManyToOne(() => AlmacenOrden, (orden) => orden.detalles, {
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'orden_id' })
  almacenOrden: AlmacenOrden;

  @ManyToOne(() => Producto)
  @JoinColumn({ name: 'producto_id' })
  producto: Producto;
}
