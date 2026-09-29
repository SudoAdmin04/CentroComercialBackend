import {
  Entity,
  Column,
  ManyToOne,
  JoinColumn,
  OneToOne,
  OneToMany,
  ManyToMany,
} from 'typeorm';
import { Rol } from 'src/roles/entities/role.entity';
import { Perfil } from './perfil.entity';
import { Permiso } from 'src/permisos/entities/permiso.entity';
import { BitacoraAcceso } from 'src/bitacora-accesos/entities/bitacora-acceso.entity';
import { BaseCatalog } from 'src/common/entitites/base.catalog';
import { Ticket } from 'src/ticket/entity/ticket.entity';
import { Contrato } from 'src/contrato/entity/contrato.entity';

@Entity('usuarios')
export class Usuario extends BaseCatalog {
  @Column({ unique: true, name: 'nombre_usuario' })
  nombreUsuario: string;

  @Column({ unique: true })
  correo: string;

  @Column({ select: false })
  contrasena: string;

  @Column({ name: 'rfc', nullable: true })
  rfc?: string;

  @Column({ name: 'telefono', nullable: true })
  telefono?: string;

  @Column({ name: 'rol_id', nullable: false })
  rolId: number;

  @ManyToOne(() => Rol, (rol) => rol.usuarios)
  @JoinColumn({ name: 'rol_id' })
  rol: Rol;

  @OneToOne(() => Perfil, (perfil) => perfil.usuario, {
    cascade: true,
    onDelete: 'CASCADE',
  })
  perfil: Perfil;

  @OneToMany(() => Permiso, (permiso) => permiso.usuario, {
    cascade: true,
    onDelete: 'CASCADE',
  })
  permisos: Permiso[];

  @ManyToMany(() => Contrato, (contrato) => contrato.locatarios)
  contratos: Contrato[];

  @OneToMany(() => BitacoraAcceso, (bitacora) => bitacora.usuario)
  bitacoras: BitacoraAcceso[];

  @OneToMany(() => Ticket, (ticket) => ticket.usuarioAsignado)
  ticketsAsignados: Ticket[];
}
