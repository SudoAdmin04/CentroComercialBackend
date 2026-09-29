import { Controller, Get } from '@nestjs/common';
import { AuthGuard } from 'src/auth/guards/auth.guard';
import { CommonDecorators } from 'src/common/decorators/common-decorators.decorator';
import { Roles } from 'src/roles/decorators/get-roles.decorator';
import { RolesEnum } from 'src/roles/enums/roles.enum';
import { RolesGuard } from 'src/roles/guards/roles.guard';
import { LocalFileType } from 'src/local/enum/file-types-enum';
import { ApiGetListResponse } from 'src/common/decorators/modular-api-responses.decorator';
import { CatalogosResponseDto } from './dto/response/catalogos-response.dto';
import { TicketPriority } from 'src/ticket/enum/ticket-prioritys.enum';
import { TicketCategories } from 'src/ticket/enum/ticket-categories.enum';
import { TicketStatus } from 'src/ticket/enum/ticket-status.enum';
import { LocalStatus } from 'src/local/enum/status-enum';
import { NotificationEntities } from 'src/notificaciones/enums/notification-entities.enum';
import { NotificationType } from 'src/notificaciones/enums/notification-types.enum';
import { AlmacenOrdenType } from 'src/almacen-orden/enum/almacen-orden-types.enum';
import { AlmacenOrdenStatus } from 'src/almacen-orden/enum/almacen-orden-status.enum';
import { Mantenimiento } from 'src/mantenimientos/entities/mantenimiento.entity';
import { MantenimientoFrecuencia } from 'src/mantenimientos/enum/mantenimiento-frecuencia.enum';

@Roles(
  RolesEnum.ADMINGOD,
  RolesEnum.ADMINISTRADOR,
  RolesEnum.LOCATARIO,
  RolesEnum.VISITA,
)
@CommonDecorators('Catalogos', AuthGuard, RolesGuard)
@Controller('catalogos')
export class CatalogosController {
  @Get()
  @ApiGetListResponse(CatalogosResponseDto, 'Para obtener todos los catalogos')
  findAll(): CatalogosResponseDto {
    return {
      tiposDocumentos: Object.values(LocalFileType),
      roles: Object.values(RolesEnum),
      categoriasTickets: Object.values(TicketCategories),
      prioridadesTickets: Object.values(TicketPriority),
      estatusTickets: Object.values(TicketStatus),
      estatusLocales: Object.values(LocalStatus),
      entitiesNotificaciones: Object.values(NotificationEntities),
      tiposNotificaciones: Object.values(NotificationType),
      tiposOrdenesAlmacen: Object.values(AlmacenOrdenType),
      estatusOrdenesAlmacen: Object.values(AlmacenOrdenStatus),
      frecuenciasMantenimiento: Object.values(MantenimientoFrecuencia),
    };
  }
}
