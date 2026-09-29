import { Column, Entity } from 'typeorm';
import { ApiProperty } from '@nestjs/swagger';
import { BaseCatalog } from 'src/common/entitites/base.catalog';

@Entity()
export class Perfil extends BaseCatalog {
  @ApiProperty({ example: 'Juan' })
  @Column({ type: 'varchar', length: 150 })
  nombre: string;

  @ApiProperty({ example: 'Perez' })
  @Column({ type: 'varchar', length: 150 })
  apellidoPaterno: string;

  @ApiProperty({ example: 'Gomez' })
  @Column({ type: 'varchar', length: 150 })
  apellidoMaterno: string;

  @ApiProperty({ example: 'M' })
  @Column({ type: 'varchar', length: 1, nullable: true })
  genero: string;

  @ApiProperty({ example: '1990-05-15' })
  @Column({ type: 'date', nullable: true })
  fechaNacimiento: Date;

  @ApiProperty({ example: 'uploads/perfil-juan.jpg' })
  @Column({ type: 'varchar', length: 250, nullable: true })
  foto: string;
}
