import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  UseInterceptors,
  UploadedFiles,
  Query,
  UseGuards,
  ParseIntPipe,
  ParseUUIDPipe,
  BadRequestException,
} from '@nestjs/common';
import { TicketService } from './ticket.service';
import { CreateTicketDto } from './dto/request/create-ticket-request.dto';
import { UpdateTicketDto } from './dto/request/update-ticket-request.dto';
import { FileFieldsInterceptor } from '@nestjs/platform-express';
import { CleanupFilesInterceptor } from 'src/interceptors/file.interceptor';
import { createMulterOptions } from 'src/uploads/config/multer.config';
import {
  ApiBadRequestResponse,
  ApiBody,
  ApiConsumes,
  ApiQuery,
} from '@nestjs/swagger';
import { GetUser } from 'src/auth/decorators/get-user.decorator';
import type { ITokenPayload } from 'src/auth/interfaces/ITokenPayload.interface';
import { UploadsService } from 'src/uploads/uploads.service';
import { INewTicket } from './interface/INewTicket.interface';
import { TicketResponseDto } from './dto/response/ticket-response.dto';
import { ValidateAdmin } from 'src/common/decorators/validate-admin.decorator';
import { CommonDecorators } from 'src/common/decorators/common-decorators.decorator';
import { AuthGuard } from 'src/auth/guards/auth.guard';
import {
  ApiCreateResponse,
  ApiGetListResponse,
  ApiGetOneResponse,
  ApiUpdateResponse,
  ApiUpdateStatusResponse,
} from 'src/common/decorators/modular-api-responses.decorator';
import { TicketPaginatedResponseDto } from './dto/response/paginated-response.dto';
import { IGetTicket } from './interface/IGetTicket.interface';
import { GetTicketDto } from './dto/request/get-ticket-request.dto';
import {
  BaseResponseDto,
  TransformResponse,
} from 'src/common/dtos/base-responses.dto';
import { TicketStatus } from './enum/ticket-status.enum';
import { RolesEnum } from 'src/roles/enums/roles.enum';
import { AsignTicketToUserRequestDto } from './dto/request/asign-ticket-user-request.dto';
import { RolesGuard } from 'src/roles/guards/roles.guard';
import { Roles } from 'src/roles/decorators/get-roles.decorator';
import {
  AddFileTicketResponseDto,
  FileTicketDto,
} from './dto/response/add-file-ticket-response.dto';
import { AddFileTicketRequestDto } from './dto/request/add-file-ticket-request.dto';
import { Transform } from 'class-transformer';

@CommonDecorators('Tickets', AuthGuard)
@Controller('tickets')
export class TicketsController {
  constructor(
    private readonly ticketsService: TicketService,
    private readonly uploadsService: UploadsService,
  ) {}

  @Post()
  @ApiCreateResponse(TicketResponseDto, 'Para crear un ticket nuevo')
  @ApiConsumes('multipart/form-data')
  @UseInterceptors(
    CleanupFilesInterceptor,
    FileFieldsInterceptor(
      [
        {
          name: 'file',
          maxCount: 3,
        },
      ],
      createMulterOptions('tickets'),
    ),
  )
  async create(
    @GetUser() user: ITokenPayload,
    @Body()
    createTicketDto: CreateTicketDto,
    @UploadedFiles() files: { file?: Express.Multer.File[] },
  ): Promise<TicketResponseDto> {
    const images = files.file?.map((file) => {
      return this.uploadsService.guardarImagen(file, 'tickets');
    });

    const payload: INewTicket = {
      userId: user.sub,
      data: createTicketDto,
      imagePaths: images,
    };

    const ticket = await this.ticketsService.create(payload);

    return TransformResponse.fromEntity<TicketResponseDto>(
      TicketResponseDto,
      ticket,
    );
  }

  @Get('paginacion')
  @ApiGetListResponse(
    TicketPaginatedResponseDto,
    'Para obtener todos los tickets registrados de manera paginada',
    false,
  )
  @ApiBadRequestResponse({
    description: 'Cuerpo de solicitud inválido',
    type: BaseResponseDto,
  })
  async findAllPaginated(
    @Query() getTicketDto: GetTicketDto,
    @GetUser() userData: ITokenPayload,
    @ValidateAdmin() isAdmin: boolean,
  ): Promise<TicketPaginatedResponseDto> {
    const { locales, rolNombre, sub } = userData;

    const rol: RolesEnum = RolesEnum[rolNombre.toUpperCase()];

    const payload: IGetTicket = {
      isAdmin,
      locales,
      rolNombre: rol,
      userId: sub,
      paginacionDto: getTicketDto,
    };

    const { total, data } = await this.ticketsService.findAllPaginated(payload);

    return {
      total: total,
      data: TransformResponse.fromEntityArray<TicketResponseDto>(
        TicketResponseDto,
        data,
      ),
    };
  }

  // @Get('calendario')
  // @ApiGetListResponse(
  //   GetCalendarTicketResponseDto,
  //   'Para obtener el calendario de tickets',
  // )
  // async getCalendarTicket(@Query() getCalendarTicketDto: GetCalendarTicketDto) {
  //   return await this.ticketsService.getCalendarTicket(getCalendarTicketDto);
  // }

  @Get(':uuid')
  @ApiGetOneResponse(TicketResponseDto, 'Para buscar un ticket por su UUID')
  async findOne(@Param('uuid') uuid: string): Promise<TicketResponseDto> {
    const ticket = await this.ticketsService.findOne(uuid);

    return TransformResponse.fromEntity<TicketResponseDto>(
      TicketResponseDto,
      ticket,
    );
  }

  @Patch(':uuid')
  @ApiUpdateResponse(TicketResponseDto, 'Para editar los detalles de un Ticket')
  async update(
    @Param('uuid') uuid: string,
    @Body() updateTicketDto: UpdateTicketDto,
  ): Promise<TicketResponseDto> {
    const ticket = await this.ticketsService.update(uuid, updateTicketDto);

    return TransformResponse.fromEntity<TicketResponseDto>(
      TicketResponseDto,
      ticket,
    );
  }

  @Patch(':uuid/estatus')
  @ApiUpdateResponse(
    TicketResponseDto,
    'Para actualizar el status de un ticket',
  )
  @ApiQuery({
    name: 'estatus',
    description: 'Nuevo estatus del ticket',
    enum: TicketStatus,
  })
  async updateStatus(
    @GetUser('sub') sub: number,
    @Param('uuid') uuid: string,
    @Query('estatus') estatus: TicketStatus,
  ) {
    const ticket = await this.ticketsService.updateStatus(uuid, sub, estatus);

    return TransformResponse.fromEntity<TicketResponseDto>(
      TicketResponseDto,
      ticket,
    );
  }

  @UseGuards(RolesGuard)
  @Roles(RolesEnum.ADMINGOD, RolesEnum.ADMINISTRADOR, RolesEnum.MANTENIMIENTO)
  @Patch(':uuid/asignar')
  @ApiUpdateResponse(TicketResponseDto, 'Para asignar un usuario a un ticket')
  async asignUserToTicket(
    @Param('uuid') ticketUuid: string,
    @GetUser('sub') sub: number,
    @Body() request: AsignTicketToUserRequestDto,
  ): Promise<TicketResponseDto> {
    const { usuarioId } = request;

    const ticket = await this.ticketsService.asignTicket(
      ticketUuid,
      usuarioId,
      sub,
    );

    return TransformResponse.fromEntity<TicketResponseDto>(
      TicketResponseDto,
      ticket,
    );
  }

  @Post(':uuid/adjuntos')
  @ApiConsumes('multipart/form-data')
  @UseInterceptors(
    CleanupFilesInterceptor,
    FileFieldsInterceptor(
      [
        {
          name: 'file',
          maxCount: 3,
        },
      ],
      createMulterOptions('tickets'),
    ),
  )
  @ApiBody({ type: AddFileTicketRequestDto })
  @ApiCreateResponse(
    AddFileTicketResponseDto,
    'Para agregar adjuntos a un ticket por separado',
  )
  async addFileToTicket(
    @GetUser('sub') sub: number,
    @Param('uuid', ParseUUIDPipe) uuid: string,
    @UploadedFiles() files: { file?: Express.Multer.File[] },
  ): Promise<AddFileTicketResponseDto> {
    if (!files?.file || files.file.length === 0) {
      throw new BadRequestException('Debes enviar al menos un archivo.');
    }

    const filesToSave = files.file.map((file) =>
      this.uploadsService.guardarImagen(file, 'tickets'),
    );

    const savedFiles = await this.ticketsService.addFilesToTicket(
      sub,
      uuid,
      filesToSave,
    );

    return {
      ticketUuid: uuid,
      adjuntos: TransformResponse.fromEntityArray<FileTicketDto>(
        FileTicketDto,
        savedFiles,
      ),
    };
  }

  @Patch(':uuid/files/:fileId/desactivar')
  @ApiUpdateStatusResponse(
    'Para eliminar de manera parcial un adjunto de tickets',
  )
  async deleteFileFromTicket(
    @GetUser('sub') sub: number,
    @Param('uuid', ParseUUIDPipe) ticketUuid: string,
    @Param('fileId', ParseIntPipe) fileId: number,
  ): Promise<void> {
    return await this.ticketsService.deleteFileFromTicket(
      sub,
      ticketUuid,
      fileId,
    );
  }
}
