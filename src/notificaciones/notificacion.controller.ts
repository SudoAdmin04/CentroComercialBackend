import { Controller, Get, Body, Patch, Sse, Query } from '@nestjs/common';
import { NotificationService } from './notification.service';
import { CommonDecorators } from 'src/common/decorators/common-decorators.decorator';
import { AuthGuard } from 'src/auth/guards/auth.guard';
import {
  ApiGetListResponse,
  ApiUpdateStatusResponse,
} from 'src/common/decorators/modular-api-responses.decorator';
import { GetUser } from 'src/auth/decorators/get-user.decorator';
import {
  BaseResponseDto,
  TransformResponse,
} from 'src/common/dtos/base-responses.dto';
import {
  ApiBadRequestResponse,
  ApiBody,
  ApiOkResponse,
  ApiOperation,
  ApiProduces,
  ApiUnauthorizedResponse,
} from '@nestjs/swagger';
import { Observable } from 'rxjs';
import {
  NotificationSseService,
  SseMessageEvent,
} from './notification-sse.service';
import { SetReadNotification } from './dto/request/set-read-notification-request.dto';
import { GetNotificationResponseDto } from './dto/response/get-notification-response.dto';
import { GetNotificationPagedResponseDto } from './dto/response/get-notification-paged-response.dto';
import { GetNotificationPagedRequestDto } from './dto/request/get-notification-paged-request.dto';
import { GetLatestNotificationsResponseDto } from './dto/response/get-latest-notifications-response.dto';
import { GetUserNotificationResponseDto } from './dto/response/get-user-notification-response.dto';

@CommonDecorators('Notificaciones', AuthGuard)
@Controller('notificaciones')
export class NotificacionesController {
  constructor(
    private readonly notificationService: NotificationService,
    private readonly notificationSseService: NotificationSseService,
  ) {}

  @Get('nuevas')
  @ApiGetListResponse(
    GetLatestNotificationsResponseDto,
    'Para obtener un listado de las 10 notificaciones mas recientes',
  )
  async findTop10(
    @GetUser('sub') sub: number,
  ): Promise<GetLatestNotificationsResponseDto> {
    return await this.notificationService.findTop10(sub);
  }

  @Get('paginacion')
  @ApiGetListResponse(
    GetNotificationPagedResponseDto,
    'Para obtener todas las notificaciones de manera paginada',
  )
  @ApiBadRequestResponse({
    description: 'Errores de validación en el Body',
    type: BaseResponseDto,
  })
  async findPaged(
    @GetUser('sub') sub: number,
    @Query() request: GetNotificationPagedRequestDto,
  ): Promise<GetNotificationPagedResponseDto> {
    const { total, data } = await this.notificationService.findPaged(
      sub,
      request,
    );

    return {
      total,
      data: TransformResponse.fromEntityArray<GetNotificationResponseDto>(
        GetNotificationResponseDto,
        data,
      ),
    };
  }

  @Sse('sse/stream')
  @ApiOperation({
    summary: 'Para obtener stream de notificaciones en tiempo real.',
  })
  @ApiProduces('text/event-stream')
  @ApiOkResponse({
    description: 'Stream de notificaciones en tiempo real.',
    type: GetUserNotificationResponseDto,
  })
  @ApiUnauthorizedResponse({
    description: 'No autorizado',
  })
  subscribeToTicketUpdates(
    @GetUser('sub') userId: number,
  ): Observable<SseMessageEvent> {
    return this.notificationSseService.getNotificacionesForUsuario(userId);
  }

  @Patch('marcar-leidas')
  @ApiUpdateStatusResponse('Para marcar como leidas notificaciones')
  @ApiBody({
    description:
      'Notificaciones a marcar como leidas, enviar [ ] para marcar TODAS como leidas',
    type: SetReadNotification,
  })
  async setAsRead(
    @GetUser('sub') sub: number,
    @Body() request: SetReadNotification,
  ): Promise<void> {
    const { notificaciones } = request;

    return await this.notificationService.setAsRead(sub, notificaciones);
  }
}
