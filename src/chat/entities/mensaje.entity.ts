import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { Conversacion } from './conversacion.entity';
import { Usuario } from 'src/usuario/entity';

// @Entity('mensajes')
export class Mensaje {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  conversacionId: number;

  @Column()
  usuarioId: number;

  @Column({ type: 'text' })
  contenido: string;

  @Column({ default: () => 'NOW()' })
  fechaCreacion: Date;

  @ManyToOne(() => Conversacion, (c) => c.mensajes, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'conversacionId' })
  conversacion: Conversacion;

  @ManyToOne(() => Usuario, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'usuarioId' })
  usuario: Usuario;
}
