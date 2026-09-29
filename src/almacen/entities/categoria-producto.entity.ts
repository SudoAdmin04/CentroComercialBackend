import { BaseCatalog } from 'src/common/entitites/base.catalog';
import { Column, Entity } from 'typeorm';

@Entity('categorias_producto')
export class CategoriaProducto extends BaseCatalog {
  @Column({
    name: 'nombre',
    type: 'varchar',
    length: 100,
    nullable: false,
  })
  nombre: string;
}
