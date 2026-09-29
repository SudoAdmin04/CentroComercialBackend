import { bool, boolean } from 'joi';
import { BaseCatalog } from 'src/common/entitites/base.catalog';
import { Local } from 'src/local/entity/local.entity';
import { Usuario } from 'src/usuario/entity';
import {
  Column,
  Entity,
  Index,
  JoinTable,
  ManyToMany,
  ManyToOne,
} from 'typeorm';

@Entity('contratos')
export class Contrato extends BaseCatalog {
  @Index('IDX_CONTRATO_FOLIO')
  @Column({
    name: 'folio',
    type: 'varchar',
    length: 50,
  })
  folio: string;

  @Column({
    name: 'fecha_inicio',
    type: 'date',
  })
  fechaInicio: Date;

  @Column({
    name: 'fecha_termino',
    type: 'date',
  })
  fechaTermino: Date;

  @Column({
    name: 'notificado_expiracion',
    type: 'boolean',
    nullable: false,
    default: false,
  })
  notificadoExpiracion: boolean;

  @ManyToOne(() => Local, (local) => local.contratos)
  local: Local;

  @ManyToMany(() => Usuario, (usuario) => usuario.contratos)
  @JoinTable({
    name: 'contrato_locatarios',
    joinColumn: { name: 'contrato_id', referencedColumnName: 'id' },
    inverseJoinColumn: { name: 'locatario_id', referencedColumnName: 'id' },
  })
  locatarios: Usuario[];
}
