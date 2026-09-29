import { BaseCatalog } from 'src/common/entitites/base.catalog';
import { Entity, Index, JoinColumn, ManyToOne } from 'typeorm';
import { Column } from 'typeorm';
import { Usuario } from 'src/usuario/entity';
import { NotificationEntities } from '../enums/notification-entities.enum';
import { NotificationType } from '../enums/notification-types.enum';

@Entity('notificaciones')
export class Notificacion extends BaseCatalog {
  @Column({
    enum: NotificationType,
    type: 'enum',
    nullable: false,
  })
  tipo: NotificationType;

  @Column({
    enum: NotificationEntities,
    type: 'enum',
    nullable: true,
  })
  modulo: NotificationEntities;

  @Column({
    type: 'varchar',
    nullable: false,
  })
  titulo: string;

  @Column({
    type: 'varchar',
    length: 255,
    nullable: false,
  })
  mensaje: string;

  @Column({
    type: 'boolean',
    default: false,
  })
  leida: boolean;

  @Column({
    type: 'int',
    nullable: true,
    default: null,
  })
  localId: number;

  @Column({
    type: 'varchar',
    name: 'recurso_id',
    nullable: true,
  })
  recursoId: number | string;

  @Index()
  @ManyToOne(() => Usuario, { nullable: false })
  @JoinColumn({ name: 'usuario_destino' })
  usuarioDestino: Usuario;
}
