import { BaseCatalog } from 'src/common/entitites/base.catalog';
import { Plaza } from 'src/plazas/entities/plaza.entity';
import { Column, Entity, JoinColumn, ManyToOne, OneToMany } from 'typeorm';
import { Inventario } from './inventario.entity';

@Entity('almacen')
export class Almacen extends BaseCatalog {
  @Column({
    name: 'nombre',
    type: 'varchar',
    length: 255,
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
    name: 'plaza_id',
    nullable: false,
    type: 'int',
  })
  plazaId: number;

  @OneToMany(() => Inventario, (i) => i.almacen)
  inventarios: Inventario[];

  @ManyToOne(() => Plaza)
  @JoinColumn({ name: 'plaza_id' })
  plaza: Plaza;
}
