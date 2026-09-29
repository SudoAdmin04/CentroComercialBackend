import {
  Column,
  CreateDateColumn,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';
import { Usuario } from 'src/usuario/entity';
import { ApiProperty } from '@nestjs/swagger';

export abstract class BaseCatalog {
  @ApiProperty({ example: 1 })
  @PrimaryGeneratedColumn()
  id: number;

  @ApiProperty({ example: new Date(), readOnly: true })
  @CreateDateColumn({
    name: 'fecha_creacion',
    type: 'timestamptz',
  })
  fechaCreacion: Date;

  @ApiProperty({ example: new Date(), readOnly: true })
  @UpdateDateColumn({
    name: 'fecha_actualizacion',
    type: 'timestamptz',
  })
  fechaActualizacion: Date;

  @ApiProperty({ example: true })
  @Column({ nullable: false, default: true })
  activo: boolean;

  @ApiProperty({
    type: () => Usuario,
  })
  @ManyToOne(() => Usuario, { nullable: true, eager: false })
  @JoinColumn({ name: 'usuario_id' })
  usuario: Usuario;
}
