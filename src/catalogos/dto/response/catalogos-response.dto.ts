import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { AlmacenOrdenStatus } from 'src/almacen-orden/enum/almacen-orden-status.enum';
import { AlmacenOrdenType } from 'src/almacen-orden/enum/almacen-orden-types.enum';
import { LocalFileType } from 'src/local/enum/file-types-enum';
import { LocalStatus } from 'src/local/enum/status-enum';
import { MantenimientoFrecuencia } from 'src/mantenimientos/enum/mantenimiento-frecuencia.enum';
import { NotificationEntities } from 'src/notificaciones/enums/notification-entities.enum';
import { NotificationType } from 'src/notificaciones/enums/notification-types.enum';
import { RolesEnum } from 'src/roles/enums/roles.enum';
import { TicketCategories } from 'src/ticket/enum/ticket-categories.enum';
import { TicketPriority } from 'src/ticket/enum/ticket-prioritys.enum';
import { TicketStatus } from 'src/ticket/enum/ticket-status.enum';

export class CatalogosResponseDto {
  @ApiProperty({
    example: ['INE', 'FOTO', 'LICENCIA'],
    isArray: true,
    enumName: 'LocalFileTypes',
    enum: LocalFileType,
  })
  tiposDocumentos: LocalFileType[];

  @ApiProperty({
    example: ['USUARIO_BASE', 'USUARIO_AVANZADO'],
    isArray: true,
    enumName: 'RolesEnum',
    enum: RolesEnum,
  })
  roles: RolesEnum[];

  @ApiProperty({
    example: ['LIMPIEZA', 'SEGURIDAD'],
    isArray: true,
    enumName: 'TicketCategories',
    enum: TicketCategories,
  })
  categoriasTickets: TicketCategories[];

  @ApiProperty({
    example: ['ABIERTO', 'CERRADO'],
    isArray: true,
    enumName: 'TicketPriority',
    enum: TicketPriority,
  })
  prioridadesTickets: TicketPriority[];

  @ApiProperty({
    example: ['ABIERTO', 'CERRADO'],
    isArray: true,
    enumName: 'TicketStatus',
    enum: TicketStatus,
  })
  estatusTickets: TicketStatus[];

  @ApiProperty({
    example: ['DISPONIBLE', 'CERRADO'],
    isArray: true,
    enumName: 'LocalStatus',
    enum: LocalStatus,
  })
  estatusLocales: LocalStatus[];

  @ApiProperty({
    example: [NotificationEntities.PLAZAS, NotificationEntities.CONTRATOS],
    isArray: true,
    enumName: 'NotificationEntities',
    enum: NotificationEntities,
  })
  entitiesNotificaciones: NotificationEntities[];

  @ApiProperty({
    example: [
      NotificationType.DOCUMENTO_EXPIRADO,
      NotificationType.DOCUMENTO_POR_EXPIRAR,
    ],
    isArray: true,
    enumName: 'NotificationType',
    enum: NotificationType,
  })
  tiposNotificaciones: NotificationType[];

  @ApiProperty({
    example: [AlmacenOrdenType.ENTRADA],
    isArray: true,
    enumName: 'AlmacenOrdenType',
    enum: AlmacenOrdenType,
  })
  tiposOrdenesAlmacen: AlmacenOrdenType[];

  @ApiProperty({
    enumName: 'AlmacenOrdenStatus',
    enum: AlmacenOrdenStatus,
    isArray: true,
    example: [AlmacenOrdenStatus.PENDIENTE, AlmacenOrdenStatus.CANCELADA],
  })
  estatusOrdenesAlmacen: AlmacenOrdenStatus[];

  @ApiProperty({
    enum: MantenimientoFrecuencia,
    enumName: 'MantenimientoFrecuencia',
    isArray: true,
    example: [MantenimientoFrecuencia.ANUAL, MantenimientoFrecuencia.MENSUAL],
  })
  frecuenciasMantenimiento: MantenimientoFrecuencia[];
}
