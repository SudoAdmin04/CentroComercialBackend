import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  ParseIntPipe,
  Query,
  UseInterceptors,
  UploadedFile,
} from '@nestjs/common';
import { LocalService } from './local.service';
import { CreateLocaleDto } from './dto/request/create-locale.dto';
import { UpdateLocaleDto } from './dto/request/update-locale.dto';
import { ApiConsumes } from '@nestjs/swagger';
import {
  LocalesGetResponseDto,
  LocalesCreateUpdateResponseDto,
} from './dto/response/locales-response.dto';
import { PaginacionDto } from 'src/common/dtos/paginacion.dto';
import { GetUser } from 'src/auth/decorators/get-user.decorator';
import { CleanupFilesInterceptor } from 'src/interceptors/file.interceptor';
import { FileInterceptor } from '@nestjs/platform-express';
import { createMulterOptions } from 'src/uploads/config/multer.config';
import { UploadFilesRequestDto } from './dto/request/upload-files-request.dto';
import { UploadsService } from 'src/uploads/uploads.service';
import { RolesGuard } from 'src/roles/guards/roles.guard';
import { RolesEnum } from 'src/roles/enums/roles.enum';
import { Roles, ROLES_KEY } from 'src/roles/decorators/get-roles.decorator';
import { ValidateAdmin } from 'src/common/decorators/validate-admin.decorator';
import {
  ApiCreateResponse,
  ApiGetListResponse,
  ApiGetOneResponse,
  ApiUpdateResponse,
  ApiUpdateStatusResponse,
} from 'src/common/decorators/modular-api-responses.decorator';
import { LocalAdjuntosResponseDto } from './dto/response/locales-adjuntos-response.dto';
import { CommonDecorators } from 'src/common/decorators/common-decorators.decorator';
import { AuthGuard } from 'src/auth/guards/auth.guard';
import { LocalPaginatedResponseDto } from './dto/response/locales-paginated-response.dto';
import { TransformResponse } from 'src/common/dtos/base-responses.dto';
import { UpdateStatusRequestDto } from 'src/common/dtos/update-status-request.dto';
import type { ITokenPayload } from 'src/auth/interfaces/ITokenPayload.interface';
import { DropdownFillerResponseDto } from 'src/common/dtos/dropdown-filler-response.dto';
import { LocalMapDataResponseDto } from './dto/response/local-map-data-response.dto';
import { IBaseController } from 'src/common/interfaces/base-controller.interface';

@Roles(
  RolesEnum.ADMINGOD,
  RolesEnum.ADMINISTRADOR,
  RolesEnum.LOCATARIO,
  RolesEnum.VISITA,
)
@CommonDecorators('Locales', AuthGuard, RolesGuard)
@Controller('locales')
export class LocalController implements IBaseController<
  CreateLocaleDto,
  UpdateLocaleDto,
  LocalesGetResponseDto,
  LocalPaginatedResponseDto
> {
  constructor(
    private readonly localesService: LocalService,
    private readonly uploadService: UploadsService,
  ) {}

  @Post()
  @ApiCreateResponse(LocalesGetResponseDto, 'Para crear un local nuevo.')
  async create(
    @GetUser('sub') userId: number,
    @Body() request: CreateLocaleDto,
  ): Promise<LocalesGetResponseDto> {
    const newLocal = await this.localesService.create(userId, request);

    return TransformResponse.fromEntity<LocalesGetResponseDto>(
      LocalesGetResponseDto,
      newLocal,
    );
  }

  @Get('dropdown')
  @ApiGetListResponse(
    DropdownFillerResponseDto,
    'Para obtener listado para dropdowns',
  )
  @Roles(
    RolesEnum.ADMINGOD,
    RolesEnum.ADMINISTRADOR,
    RolesEnum.LOCATARIO,
    RolesEnum.MANTENIMIENTO,
  )
  async findAllDropdownFiltered?(
    @GetUser() userData: ITokenPayload,
  ): Promise<DropdownFillerResponseDto[]> {
    const { locales, rolNombre } = userData;

    return await this.localesService.findAllDropdownFiltered(
      rolNombre,
      locales,
    );
  }

  @Get('mapa')
  @ApiGetListResponse(
    LocalMapDataResponseDto,
    'Para obtener datos de locales para mapa de la plaza',
  )
  async findMapData(): Promise<LocalMapDataResponseDto[]> {
    const mapData = await this.localesService.findMapData();

    return TransformResponse.fromEntityArray<LocalMapDataResponseDto>(
      LocalMapDataResponseDto,
      mapData,
    );
  }

  @Get('paginacion')
  @ApiGetListResponse(
    LocalPaginatedResponseDto,
    'Para obtener registros de locales paginados',
    false,
  )
  async findAllPaginatedFiltered(
    @Query() paginado: PaginacionDto,
    @GetUser('locales') locales: number[],
    @ValidateAdmin() isAdmin: boolean,
  ): Promise<LocalPaginatedResponseDto> {
    const allLocales = await this.localesService.findAllPaginatedFiltered(
      locales,
      isAdmin,
      paginado,
    );

    return {
      total: allLocales.total,
      data: TransformResponse.fromEntityArray<LocalesGetResponseDto>(
        LocalesGetResponseDto,
        allLocales.data,
      ),
    };
  }

  @Post('/adjuntos')
  @UseInterceptors(
    CleanupFilesInterceptor,
    FileInterceptor('file', createMulterOptions('locales-adjuntos')),
  )
  @ApiConsumes('multipart/form-data')
  @ApiCreateResponse(
    LocalAdjuntosResponseDto,
    'Para subir archivos adjuntos referentes al local',
  )
  async uploadFile(
    @UploadedFile() file: Express.Multer.File,
    @Body() body: UploadFilesRequestDto,
    @GetUser('sub') userId: number,
  ): Promise<LocalAdjuntosResponseDto> {
    const filePath = this.uploadService.guardarImagen(file, 'locales-adjuntos');
    const savedFile = await this.localesService.uploadFiles(
      filePath,
      body,
      userId,
    );

    return TransformResponse.fromEntity<LocalAdjuntosResponseDto>(
      LocalAdjuntosResponseDto,
      savedFile,
    );
  }

  @Get(':id')
  @ApiGetOneResponse(LocalesGetResponseDto, 'Para obtener un local por su ID')
  async findOneByIdFiltered(
    @Param('id', ParseIntPipe) id: number,
    @GetUser('sub') sub: number,
    @ValidateAdmin() isAdmin: boolean,
  ): Promise<LocalesGetResponseDto> {
    const local = await this.localesService.findOneByIdFiltered(
      id,
      sub,
      isAdmin,
    );

    return TransformResponse.fromEntity<LocalesGetResponseDto>(
      LocalesGetResponseDto,
      local,
    );
  }

  @Patch(':id')
  @ApiUpdateResponse(
    LocalesCreateUpdateResponseDto,
    'Para actualizar un local por su ID',
  )
  async update(
    @GetUser('sub') userId: number,
    @Param('id', ParseIntPipe) id: number,
    @Body() request: UpdateLocaleDto,
  ): Promise<LocalesGetResponseDto> {
    const local = await this.localesService.update(id, userId, request);

    return TransformResponse.fromEntity<LocalesCreateUpdateResponseDto>(
      LocalesCreateUpdateResponseDto,
      local,
    );
  }

  @Patch(':id/activo')
  @ApiUpdateStatusResponse('Para activar/desactivar un local')
  async updateStatus(
    @Param('id', ParseIntPipe) id: number,
    @GetUser('sub') userId: number,
    @Body() request: UpdateStatusRequestDto,
  ): Promise<void> {
    await this.localesService.updateStatus(userId, id, request);
  }
}
