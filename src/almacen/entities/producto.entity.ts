import { BaseCatalog } from 'src/common/entitites/base.catalog';
import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  Unique,
  OneToMany,
} from 'typeorm';
import { CategoriaProducto } from './categoria-producto.entity';
import { UnidadMedida } from './unidad-medida.entity';
import { Inventario } from './inventario.entity';

@Entity('productos')
export class Producto extends BaseCatalog {
  @Column({
    name: 'nombre',
    type: 'varchar',
    length: 100,
    nullable: false,
  })
  nombre: string;

  @Column({
    name: 'descripcion',
    type: 'varchar',
    length: 255,
    nullable: true,
  })
  descripcion: string;

  @Column({
    name: 'marca',
    type: 'varchar',
    length: 100,
    nullable: true,
  })
  marca: string;

  @Column({
    name: 'modelo',
    type: 'varchar',
    length: 50,
    nullable: true,
  })
  modelo: string;

  @Column({
    name: 'numero_serie',
    type: 'varchar',
    length: 50,
    nullable: true,
  })
  numeroSerie: string;

  @Column({
    name: 'unidad_medida_id',
    type: 'int',
    nullable: true,
  })
  unidadMedidaId: number;

  @Column({
    name: 'categoria_id',
    type: 'int',
    nullable: false,
  })
  categoriaId: number;

  @ManyToOne(() => UnidadMedida)
  @JoinColumn({ name: 'unidad_medida_id' })
  unidadMedida: UnidadMedida;

  @ManyToOne(() => CategoriaProducto)
  @JoinColumn({ name: 'categoria_id' })
  categoria: CategoriaProducto;

  @OneToMany(() => Inventario, (i) => i.producto)
  inventarios: Inventario[];
}
