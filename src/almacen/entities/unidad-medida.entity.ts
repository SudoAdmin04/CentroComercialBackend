import { BaseCatalog } from 'src/common/entitites/base.catalog';
import { Column, Entity } from 'typeorm';

@Entity('unidades_medida')
export class UnidadMedida extends BaseCatalog {
  @Column({
    name: 'nombre',
    type: 'varchar',
    unique: true,
  })
  nombre: string;

  @Column({
    name: 'siglas',
    type: 'varchar',
  })
  siglas: string;
}
