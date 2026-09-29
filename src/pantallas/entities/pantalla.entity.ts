import { Column, Entity, OneToMany, ManyToOne, JoinColumn } from 'typeorm';
import { Permiso } from 'src/permisos/entities/permiso.entity';
import { BaseCatalog } from 'src/common/entitites/base.catalog';

@Entity('pantallas')
export class Pantalla extends BaseCatalog {
  @Column({ unique: true })
  nombre: string;

  @Column({ unique: true })
  ruta: string;

  @Column()
  icono: string;

  @Column()
  orden: number;

  @Column({ nullable: true })
  subMenu: string;

  @ManyToOne(() => Pantalla, (pantalla) => pantalla.id, { nullable: true })
  @JoinColumn({ name: 'padre_id' })
  padre: Pantalla;

  @OneToMany(() => Permiso, (permiso) => permiso.pantalla, { cascade: true })
  permisos: Permiso[];
}
