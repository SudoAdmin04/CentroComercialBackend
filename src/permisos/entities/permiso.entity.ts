import { Entity, Column, ManyToOne, JoinColumn, Unique } from 'typeorm';
import { Rol } from '../../roles/entities/role.entity';
import { Pantalla } from 'src/pantallas/entities/pantalla.entity';
import { BaseCatalog } from 'src/common/entitites/base.catalog';

@Entity('permisos')
@Unique('UQ_ROL_PANTALLA', ['rolId', 'pantallaId'])
export class Permiso extends BaseCatalog {
  @Column({ nullable: false, name: 'pantalla_id' })
  pantallaId: number;

  @Column({ nullable: false, name: 'rol_id' })
  rolId: number;

  @Column({ nullable: false })
  ver: boolean;

  @Column({ nullable: false })
  crear: boolean;

  @Column({ nullable: false })
  editar: boolean;

  @Column({ nullable: false })
  eliminar: boolean;

  @Column({ nullable: false })
  adjuntos: boolean;

  @Column({ nullable: false })
  reportes: boolean;

  @ManyToOne(() => Pantalla, (pantalla) => pantalla.permisos)
  @JoinColumn({ name: 'pantalla_id' })
  pantalla: Pantalla;

  @ManyToOne(() => Rol, (rol) => rol.permisos)
  @JoinColumn({ name: 'rol_id' })
  rol: Rol;
}
