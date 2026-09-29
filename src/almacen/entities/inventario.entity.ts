import { BaseCatalog } from 'src/common/entitites/base.catalog';
import { Column, Entity, JoinColumn, ManyToOne, Unique } from 'typeorm';
import { Almacen } from './almacen.entity';
import { Producto } from './producto.entity';

@Entity('inventario')
@Unique('UQ_PRODUCTO_ALMACEN', ['productoId', 'almacenId'])
export class Inventario extends BaseCatalog {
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
    default: 0,
  })
  cantidad: number;

  @Column({
    name: 'cantidad_minima',
    type: 'int',
    nullable: true,
    default: null,
  })
  cantidadMinima: number;

  @Column({
    name: 'almacen_id',
    nullable: false,
    type: 'int',
  })
  almacenId: number;

  @Column({
    name: 'fecha_ultimo_aviso',
    type: 'timestamptz',
    nullable: true,
    default: null,
  })
  fechaUltimoAviso: Date;

  @ManyToOne(() => Almacen)
  @JoinColumn({ name: 'almacen_id' })
  almacen: Almacen;

  @ManyToOne(() => Producto, (p) => p.inventarios)
  @JoinColumn({ name: 'producto_id' })
  producto: Producto;
}
