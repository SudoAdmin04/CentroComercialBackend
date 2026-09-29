import { BaseCatalog } from 'src/common/entitites/base.catalog';
import { Plaza } from 'src/plazas/entities/plaza.entity';
import { Ticket } from 'src/ticket/entity/ticket.entity';
import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  OneToMany,
  Unique,
} from 'typeorm';
import { LocalAdjunto } from './local-adjuntos.entity';
import { LocalStatus } from '../enum/status-enum';
import { Contrato } from 'src/contrato/entity/contrato.entity';

@Entity('locales')
@Unique('UQ_NOMBRE_CODIGO', ['nombre', 'codigo'])
export class Local extends BaseCatalog {
  @Column({
    type: 'varchar',
    nullable: false,
    unique: true,
  })
  nombre: string;

  @Column({
    type: 'varchar',
    nullable: false,
  })
  descripcion: string;

  @Column({
    type: 'enum',
    nullable: false,
    default: LocalStatus.DISPONIBLE,
    enum: LocalStatus,
  })
  estatus: LocalStatus;

  @Column({
    type: 'varchar',
    nullable: false,
    unique: true,
  })
  codigo: string;

  @Column({
    type: 'decimal',
    nullable: false,
  })
  costo: number;

  @Column({
    type: 'smallint',
    nullable: false,
    default: 1,
  })
  piso: number;

  @Column({
    type: 'decimal',
    nullable: false,
  })
  superficie: number;

  @Column({
    type: 'varchar',
    nullable: true,
    default: null,
  })
  observaciones: string;

  @Column({ type: 'jsonb', nullable: true, default: null })
  amenidades?: Record<string, any>;

  @ManyToOne(() => Plaza, { nullable: false, eager: false })
  @JoinColumn({ name: 'plazaId' })
  plaza: Plaza;

  @OneToMany(() => Contrato, (contrato) => contrato.local)
  contratos: Contrato[];

  @OneToMany(() => Ticket, (ticket) => ticket.local)
  ticketsCreados: Ticket[];

  @OneToMany(() => LocalAdjunto, (adjunto) => adjunto.local)
  localesAdjuntos: LocalAdjunto[];
}
