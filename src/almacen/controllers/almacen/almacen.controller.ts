import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  ParseIntPipe,
  Query,
} from '@nestjs/common';
import { AlmacenService } from '../../services/almacen/almacen.service';
import { CreateAlmacenRequestDto } from '../../dto/almacen/request/create-almacen.dto';
import { UpdateAlmacenRequestDto } from '../../dto/almacen/request/update-almacen.dto';
import { CommonDecorators } from 'src/common/decorators/common-decorators.decorator';
import { RolesGuard } from 'src/roles/guards/roles.guard';
import { AuthGuard } from 'src/auth/guards/auth.guard';
import {
  ApiCreateResponse,
  ApiGetListResponse,
  ApiGetOneResponse,
  ApiUpdateResponse,
  ApiUpdateStatusResponse,
} from 'src/common/decorators/modular-api-responses.decorator';
import { CreateAlmacenResponseDto } from '../../dto/almacen/response/create-almacen.dto';
import { GetUser } from 'src/auth/decorators/get-user.decorator';
import {
  BaseResponseDto,
  TransformResponse,
} from 'src/common/dtos/base-responses.dto';
import { Roles } from 'src/roles/decorators/get-roles.decorator';
import { RolesEnum } from 'src/roles/enums/roles.enum';
import { DropdownFillerResponseDto } from 'src/common/dtos/dropdown-filler-response.dto';
import { GetAlmacenResponseDto } from '../../dto/almacen/response/get-almacen.dto';
import { GetAlmacenPagedResponseDto } from '../../dto/almacen/response/get-almacen-paged.dto';
import { PaginacionDto } from 'src/common/dtos/paginacion.dto';
import { ApiBadRequestResponse } from '@nestjs/swagger';
import { UpdateStatusRequestDto } from 'src/common/dtos/update-status-request.dto';
import { IBaseController } from 'src/common/interfaces/base-controller.interface';
import { InventarioResponseDto } from 'src/almacen/dto/inventario/response/inventario-response.dto';
import { InventarioPagedRequestDto } from 'src/almacen/dto/inventario/request/get-inventario-paged-request.dto';
import { InventarioService } from 'src/almacen/services/inventario/inventario.service';
import { CreateInventarioRequestDto } from 'src/almacen/dto/inventario/request/create-inventario-request.dto';
import { UpdateInventarioRequestDto } from 'src/almacen/dto/inventario/request/update-inventario-request.dto';

@Roles(RolesEnum.ADMINGOD, RolesEnum.ADMINISTRADOR)
@CommonDecorators('Almacen', AuthGuard, RolesGuard)
@Controller('almacen')
export class AlmacenController implements IBaseController<
  CreateAlmacenRequestDto,
  UpdateAlmacenRequestDto,
  GetAlmacenResponseDto,
  GetAlmacenPagedResponseDto
> {
  constructor(
    private readonly almacenService: AlmacenService,
    private readonly inventarioService: InventarioService,
  ) {}

  @Post()
  @ApiCreateResponse(
    CreateAlmacenResponseDto,
    'Para crear un nuevo almacén en una plaza',
  )
  async create(
    @GetUser('sub') userId: number,
    @Body() createAlmacenDto: CreateAlmacenRequestDto,
  ) {
    const newAlmacen = await this.almacenService.create(
      userId,
      createAlmacenDto,
    );

    return TransformResponse.fromEntity<CreateAlmacenResponseDto>(
      CreateAlmacenResponseDto,
      newAlmacen,
    );
  }

  @Get('dropdown')
  @ApiGetListResponse(
    DropdownFillerResponseDto,
    'Para obtener listado para dropdowns',
  )
  async findAllDropdown(): Promise<DropdownFillerResponseDto[]> {
    return await this.almacenService.findAllDropdown();
  }

  @Get('paginacion')
  @ApiGetListResponse(
    GetAlmacenPagedResponseDto,
    'Para obtener listado de almacenes de manera paginada',
    false,
  )
  @ApiBadRequestResponse({
    description: 'Errores de validación en el Body',
    type: BaseResponseDto,
  })
  async findAllPaginated(
    @Query() request: PaginacionDto,
  ): Promise<GetAlmacenPagedResponseDto> {
    const { total, data } = await this.almacenService.findAllPaginated(request);
    return {
      total,
      data: TransformResponse.fromEntityArray<GetAlmacenResponseDto>(
        GetAlmacenResponseDto,
        data,
      ),
    };
  }

  @Get(':id')
  @ApiGetOneResponse(GetAlmacenResponseDto, 'Para buscar un almacen por su Id')
  async findOneById(id: number): Promise<GetAlmacenResponseDto> {
    const almacen = await this.almacenService.findOneById(id);

    return TransformResponse.fromEntity<GetAlmacenResponseDto>(
      GetAlmacenResponseDto,
      almacen,
    );
  }

  @Patch(':id')
  @ApiUpdateResponse(
    GetAlmacenResponseDto,
    'Para actualizar los detalles de un almacen por su Id',
  )
  async update(
    @Param('id', ParseIntPipe) id: number,
    @GetUser('sub') sub: number,
    @Body() updateAlmacenDto: UpdateAlmacenRequestDto,
  ): Promise<GetAlmacenResponseDto> {
    const updatedAlmacen = await this.almacenService.update(
      sub,
      id,
      updateAlmacenDto,
    );

    return TransformResponse.fromEntity<GetAlmacenResponseDto>(
      GetAlmacenResponseDto,
      updatedAlmacen,
    );
  }

  @Patch(':id/activo')
  @ApiUpdateStatusResponse('Para activar o desactivar un almacen')
  updateStatus(
    @GetUser('sub') userId: number,
    @Param('id', ParseIntPipe) id: number,
    @Body() request: UpdateStatusRequestDto,
  ): Promise<void> {
    return this.almacenService.updateStatus(userId, id, request);
  }

  @Post(':almacenId/inventario')
  @ApiCreateResponse(
    InventarioResponseDto,
    'Para crear inventario de un producto dentro de un almacen.',
  )
  async createInventario(
    @GetUser('sub') userId: number,
    @Param('almacenId', ParseIntPipe) almacenId: number,
    @Body() request: CreateInventarioRequestDto,
  ) {
    const newInventario = await this.inventarioService.createFiltered(
      userId,
      almacenId,
      request,
    );

    return TransformResponse.fromEntity<InventarioResponseDto>(
      InventarioResponseDto,
      newInventario,
    );
  }

  @Get(':almacenId/inventario')
  @ApiGetListResponse(
    InventarioResponseDto,
    'Para obtener el inventario por almacen Id de manera paginada.',
  )
  @ApiBadRequestResponse({
    description: 'Errores de validacion en el body',
    type: BaseResponseDto,
  })
  async findInventarioByAlmacenId(
    @Param('almacenId', ParseIntPipe) almacenId: number,
    @Query() request: InventarioPagedRequestDto,
  ) {
    const { total, data } =
      await this.inventarioService.findAllPaginatedFiltered(almacenId, request);

    return {
      total,
      data: TransformResponse.fromEntityArray<InventarioResponseDto>(
        InventarioResponseDto,
        data,
      ),
    };
  }

  @Patch(':almacenId/inventario')
  @ApiUpdateStatusResponse(
    'Para actualizar datos de un inventario por su id de almacen e inventario.',
  )
  async updateInventario(
    @GetUser('sub') userId: number,
    @Param('almacenId', ParseIntPipe) almacenId: number,
    @Body() request: UpdateInventarioRequestDto,
  ) {
    return await this.inventarioService.update(userId, almacenId, request);
  }
}
