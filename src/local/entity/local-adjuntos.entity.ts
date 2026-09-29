import { BaseCatalog } from 'src/common/entitites/base.catalog';
import { Column, Entity, JoinColumn, ManyToOne } from 'typeorm';
import { Local } from './local.entity';
import { LocalFileType } from '../enum/file-types-enum';

@Entity('locales_adjuntos')
export class LocalAdjunto extends BaseCatalog {
  @Column({
    name: 'tipo_documento',
    enum: LocalFileType,
    nullable: false,
  })
  tipoDocumento: LocalFileType;

  @Column({
    name: 'ruta',
    type: 'varchar',
    length: 255,
    nullable: false,
  })
  ruta: string;

  @Column({
    name: 'notificado_expiracion',
    type: 'boolean',
    nullable: false,
    default: false,
  })
  notificadoExpiracion: boolean;

  @Column({
    name: 'fecha_vencimiento',
    type: 'date',
    nullable: true,
    default: null,
  })
  fechaVencimiento?: Date;

  @ManyToOne(() => Local)
  @JoinColumn({ name: 'local_id' })
  local: Local;
}
