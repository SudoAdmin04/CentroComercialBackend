import { BaseCatalog } from 'src/common/entitites/base.catalog';
import { Column, Entity, JoinColumn, ManyToOne, OneToOne } from 'typeorm';
import { Ticket } from './ticket.entity';

@Entity('tickets_adjuntos')
export class TicketAdjunto extends BaseCatalog {
  @Column({
    name: 'ruta',
    length: 500,
    nullable: false,
  })
  ruta: string;

  @ManyToOne(() => Ticket)
  @JoinColumn({ name: 'ticket_id' })
  ticket: Ticket;
}
