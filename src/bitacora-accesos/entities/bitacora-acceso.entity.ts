import {
  Column,
  Entity,
  PrimaryGeneratedColumn,
  JoinColumn,
  ManyToOne,
} from 'typeorm';
import { Usuario } from 'src/usuario/entity';

@Entity('bitacora_accesos')
export class BitacoraAcceso {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ name: 'acceso', nullable: true })
  acceso: boolean;

  @Column({ nullable: true })
  descripcion: string;

  @Column({ default: () => 'NOW()' })
  fechaCreacion: Date;

  @Column({ nullable: true })
  usuarioId: number;

  @ManyToOne(() => Usuario, (usuario) => usuario.bitacoras)
  @JoinColumn({ name: 'usuarioId' })
  usuario: Usuario;
}
