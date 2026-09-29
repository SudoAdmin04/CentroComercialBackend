import { ApiProperty } from '@nestjs/swagger';
import { Expose } from 'class-transformer';
import { IsNotEmpty, IsOptional } from 'class-validator';
import { BaseCatalog } from 'src/common/entitites/base.catalog';
import { Local } from 'src/local/entity/local.entity';
import { Column, Entity, OneToMany, Unique } from 'typeorm';

@Entity('plazas')
export class Plaza extends BaseCatalog {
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
  calle: string;

  @Column({
    type: 'varchar',
    nullable: false,
  })
  colonia: string;

  @Column({
    type: 'varchar',
    nullable: false,
  })
  estado: string;

  @IsNotEmpty()
  @Column({
    type: 'varchar',
    nullable: false,
  })
  ciudad: string;

  @Column({
    type: 'varchar',
    nullable: false,
  })
  telefono: string;

  @Column({
    type: 'varchar',
    nullable: false,
    name: 'codigo_postal',
  })
  cp: string;

  @Column({
    type: 'integer',
    nullable: false,
    name: 'cantidad_locales',
  })
  numeroLocales: number;

  @Column({
    type: 'date',
    nullable: false,
    name: 'fecha_inauguracion',
  })
  fechaInauguracion: Date;

  @OneToMany(() => Local, (local) => local.plaza)
  locales: Local[];
}
