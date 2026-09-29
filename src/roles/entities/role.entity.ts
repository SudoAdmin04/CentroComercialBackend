import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';
import { OneToMany } from 'typeorm';
import { Usuario } from 'src/usuario/entity';
import { Permiso } from 'src/permisos/entities/permiso.entity';
import { ApiProperty } from '@nestjs/swagger';
import { BaseCatalog } from 'src/common/entitites/base.catalog';

@Entity('roles')
export class Rol extends BaseCatalog {
  @ApiProperty({ example: 'Administrador' })
  @Column({ unique: true })
  descripcion: string;

  @OneToMany(() => Usuario, (usuario) => usuario.rol, { eager: false })
  usuarios: Usuario[];

  @OneToMany(() => Permiso, (permiso) => permiso.rol, {
    cascade: true,
    eager: false,
  })
  permisos: Permiso[];
}
