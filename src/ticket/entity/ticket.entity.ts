import { BaseCatalog } from 'src/common/entitites/base.catalog';
import { Local } from 'src/local/entity/local.entity';
import {
  BeforeInsert,
  BeforeUpdate,
  Column,
  Entity,
  Index,
  JoinColumn,
  ManyToOne,
} from 'typeorm';
import { TicketStatus } from '../enum/ticket-status.enum';
import { Usuario } from 'src/usuario/entity';
import { TicketCategories } from '../enum/ticket-categories.enum';
import { TicketPriority } from '../enum/ticket-prioritys.enum';
import { TicketAdjunto } from './ticket-adjunto.entity';
import { OneToMany } from 'typeorm/browser';

@Entity('tickets')
@Index('IDX_TICKETS_LOCAL_FECHA', ['localId', 'fechaCreacion'])
export class Ticket extends BaseCatalog {
  @Index('IDX_TICKETS_UUID')
  @Column('uuid', { name: 'uuid', generated: 'uuid', unique: true })
  uuid: string;

  @Column({
    type: 'enum',
    enum: TicketPriority,
    nullable: false,
    default: TicketPriority.BAJA,
  })
  prioridad: string;

  @Column({ type: 'varchar', nullable: false })
  titulo: string;

  @Column({ type: 'text', nullable: false })
  descripcion: string;

  @Column({
    type: 'enum',
    enum: TicketStatus,
    nullable: false,
    default: TicketStatus.ABIERTO,
  })
  estatus: TicketStatus;

  @Column({ type: 'varchar', length: 255, nullable: true, default: null })
  detalles?: string;

  @Column({
    type: 'enum',
    enum: TicketCategories,
    nullable: false,
    default: TicketCategories.MANTENIMIENTO,
  })
  categoria: TicketCategories;

  @Column({
    type: 'timestamp',
    name: 'fecha_resolucion',
    nullable: true,
    default: null,
  })
  fechaResolucion?: Date | null;

  @ManyToOne(() => Usuario, { nullable: true })
  @JoinColumn({ name: 'usuario_asignado_id' })
  usuarioAsignado?: Usuario | null;

  @Column({ name: 'local_id', nullable: true })
  localId?: number;

  @ManyToOne(() => Local, (local) => local.ticketsCreados)
  @JoinColumn({ name: 'local_id' })
  local: Local;

  @OneToMany(() => TicketAdjunto, (ticketAdjunto) => ticketAdjunto.ticket)
  adjuntos: TicketAdjunto[];

  @BeforeInsert()
  @BeforeUpdate()
  checkFechaResolucion() {
    if (this.estatus === TicketStatus.CERRADO) {
      // Si se cierra y no tenía fecha aún, la asigna
      if (!this.fechaResolucion) {
        this.fechaResolucion = new Date();
      }
    } else {
      // Si el ticket se reabre o cambia a un estado que no es CERRADO, limpia la fecha
      this.fechaResolucion = null;
    }
  }
}
