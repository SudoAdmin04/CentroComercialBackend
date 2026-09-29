import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { Conversacion } from './conversacion.entity';
import { Usuario } from 'src/usuario/entity';

// @Entity('conversaciones_participantes')
export class ConversacionParticipante {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  conversacionId: number;

  @Column()
  usuarioId: number;

  @Column({ type: 'timestamp', nullable: true })
  ultimaLectura: Date;

  @ManyToOne(() => Conversacion, (c) => c.participantes, {
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'conversacionId' })
  conversacion: Conversacion;

  @ManyToOne(() => Usuario, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'usuarioId' })
  usuario: Usuario;
}
