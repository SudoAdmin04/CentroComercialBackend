import { ApiProperty } from '@nestjs/swagger';
import { Exclude, Expose, Transform, Type } from 'class-transformer';
import { TicketCategories } from 'src/ticket/enum/ticket-categories.enum';
import { TicketPriority } from 'src/ticket/enum/ticket-prioritys.enum';
import { TicketStatus } from 'src/ticket/enum/ticket-status.enum';

@Exclude()
export class TicketPerfilUsuarios {
  @ApiProperty({ example: 'Juan' })
  @Expose()
  nombre: string;

  @ApiProperty({ example: 'Perez' })
  @Expose()
  apellidoPaterno: string;
}

@Exclude()
export class TicketUsuariosRelacionados {
  @ApiProperty({ example: 'Juan' })
  @Expose()
  nombreUsuario: string;

  @ApiProperty({ example: 'example@gmail.com' })
  @Expose()
  correo: string;

  @ApiProperty({ type: () => TicketPerfilUsuarios })
  @Expose()
  @Type(() => TicketPerfilUsuarios)
  perfil: TicketPerfilUsuarios;
}

export class TicketPlazaAsignada {
  @ApiProperty({ example: 'Plaza Las Antorchas' })
  @Expose()
  nombre: string;

  @ApiProperty({ example: '1990-01-01' })
  @Expose()
  fechaInauguracion: string;
}
export class TicketLocalAsignado {
  @ApiProperty({ example: 'Local 1' })
  @Expose()
  nombre: string;

  @ApiProperty({ type: () => TicketPlazaAsignada })
  @Expose()
  @Type(() => TicketPlazaAsignada)
  plaza: TicketPlazaAsignada;
}

@Exclude()
export class TicketAdjuntosRelacionados {
  @ApiProperty({ example: 'url/img.jpg' })
  @Expose()
  ruta: string;
}

@Exclude()
export class TicketCreateResponseDto {
  @ApiProperty({ example: 1 })
  @Expose()
  id: number;

  @ApiProperty({
    example: '0c7a9a87-b8cb-407b-aca9-f62373cf4db2',
  })
  @Expose()
  uuid: string;

  @ApiProperty({ example: 'Limpieza en area social' })
  @Expose()
  titulo: string;

  @ApiProperty({
    example: 'El area social necesita una restauracion...',
  })
  @Expose()
  descripcion: string;

  @ApiProperty({ example: TicketPriority.BAJA })
  @Expose()
  prioridad: TicketPriority;

  @ApiProperty({ example: TicketCategories.LIMPIEZA })
  @Expose()
  categoria: TicketCategories;

  @ApiProperty({ example: TicketStatus.ABIERTO })
  @Expose()
  estatus: TicketStatus;

  @ApiProperty({
    example: 'En el asiento del comedor...',
  })
  @Expose()
  detalles: string;

  @ApiProperty({ example: '2026-08-21T22:55:15.257Z' })
  @Expose()
  fechaCreacion: string;

  @ApiProperty({ example: '2026-08-21T22:55:15.257Z' })
  @Expose()
  fechaActualizacion: string;

  @ApiProperty({
    example: '2026-08-21T22:55:15.257Z',
  })
  @Expose()
  fechaResolucion: string;

  @ApiProperty({ type: () => TicketUsuariosRelacionados })
  @Expose({ name: 'usuario' })
  @Type(() => TicketUsuariosRelacionados)
  solicitante: TicketUsuariosRelacionados;

  @ApiProperty({ type: () => TicketLocalAsignado })
  @Expose()
  @Type(() => TicketLocalAsignado)
  local: TicketLocalAsignado;

  @ApiProperty({ type: () => TicketAdjuntosRelacionados, isArray: true })
  @Expose()
  @Type(() => TicketAdjuntosRelacionados)
  adjuntos: TicketAdjuntosRelacionados[];
}

@Exclude()
export class TicketResponseDto extends TicketCreateResponseDto {
  @ApiProperty({ type: () => TicketUsuariosRelacionados })
  @Expose()
  @Type(() => TicketUsuariosRelacionados)
  usuarioAsignado: TicketUsuariosRelacionados | null;
}
