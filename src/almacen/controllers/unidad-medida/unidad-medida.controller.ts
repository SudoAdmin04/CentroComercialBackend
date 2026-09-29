import {
  Body,
  Controller,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  Query,
} from '@nestjs/common';
import { Transform } from 'class-transformer';
import { CreateUnidadMedidaRequestDto } from 'src/almacen/dto/unidad-medida/request/create-unidad-medida.dto';
import { UpdateUnidadMedidaRequestDto } from 'src/almacen/dto/unidad-medida/request/update-unidad-medida.dto';
import { CreateUnidadMedidaResponseDto } from 'src/almacen/dto/unidad-medida/response/create-unidad-medida.dto';
import { GetUnidadMedidaPagedResponseDto } from 'src/almacen/dto/unidad-medida/response/get-unidad-medida-paged.dto';
import { GetUnidadMedidaResponseDto } from 'src/almacen/dto/unidad-medida/response/get-unidad-medida.dto';
import { UnidadMedidaService } from 'src/almacen/services/unidad-medida/unidad-medida.service';
import { GetUser } from 'src/auth/decorators/get-user.decorator';
import { AuthGuard } from 'src/auth/guards/auth.guard';
import { CommonDecorators } from 'src/common/decorators/common-decorators.decorator';
import {
  ApiCreateResponse,
  ApiGetListResponse,
  ApiGetOneResponse,
  ApiUpdateResponse,
  ApiUpdateStatusResponse,
} from 'src/common/decorators/modular-api-responses.decorator';
import { TransformResponse } from 'src/common/dtos/base-responses.dto';
import { DropdownFillerResponseDto } from 'src/common/dtos/dropdown-filler-response.dto';
import { PaginacionDto } from 'src/common/dtos/paginacion.dto';
import { UpdateStatusRequestDto } from 'src/common/dtos/update-status-request.dto';
import { IBaseController } from 'src/common/interfaces/base-controller.interface';
import { Roles } from 'src/roles/decorators/get-roles.decorator';
import { RolesEnum } from 'src/roles/enums/roles.enum';
import { RolesGuard } from 'src/roles/guards/roles.guard';

@Roles(RolesEnum.ADMINGOD, RolesEnum.ADMINISTRADOR)
@CommonDecorators('Unidades Medida', AuthGuard, RolesGuard)
@Controller('unidad-medida')
export class UnidadMedidaController implements IBaseController<
  CreateUnidadMedidaRequestDto,
  UpdateUnidadMedidaRequestDto,
  GetUnidadMedidaResponseDto,
  GetUnidadMedidaPagedResponseDto
> {
  constructor(private readonly unidadMedidaService: UnidadMedidaService) {}

  @Post()
  @ApiCreateResponse(
    CreateUnidadMedidaResponseDto,
    'Para crear una nueva unidad de medida.',
  )
  async create(
    @GetUser('sub') userId: number,
    @Body() request: CreateUnidadMedidaRequestDto,
  ): Promise<GetUnidadMedidaResponseDto> {
    const newUnidad = await this.unidadMedidaService.create(userId, request);

    return TransformResponse.fromEntity<CreateUnidadMedidaResponseDto>(
      CreateUnidadMedidaResponseDto,
      newUnidad,
    );
  }

  @Get('dropdown')
  @ApiGetListResponse(
    DropdownFillerResponseDto,
    'Para obtener listado para dropdowns.',
  )
  async findAllDropdown(): Promise<DropdownFillerResponseDto[]> {
    return await this.unidadMedidaService.findAllDropdown();
  }

  @Get('paginacion')
  @ApiGetListResponse(
    GetUnidadMedidaPagedResponseDto,
    'Para obtener un listado de unidades de medida de manera paginada.',
    false,
  )
  async findAllPaginated(
    @Query() request: PaginacionDto,
  ): Promise<GetUnidadMedidaPagedResponseDto> {
    const { total, data } =
      await this.unidadMedidaService.findAllPaginated(request);

    return {
      total,
      data: TransformResponse.fromEntityArray<GetUnidadMedidaResponseDto>(
        GetUnidadMedidaResponseDto,
        data,
      ),
    };
  }

  @Get(':id')
  @ApiGetOneResponse(
    GetUnidadMedidaResponseDto,
    'Para buscar una unidad de medida por su Id.',
  )
  async findOneById(
    @Param('id', ParseIntPipe) id: number,
  ): Promise<GetUnidadMedidaResponseDto> {
    const unidad = await this.unidadMedidaService.findOneById(id);

    return TransformResponse.fromEntity<GetUnidadMedidaResponseDto>(
      GetUnidadMedidaResponseDto,
      unidad,
    );
  }

  @Patch(':id')
  @ApiUpdateResponse(
    GetUnidadMedidaResponseDto,
    'Para actualizar una unidad de medida por su Id.',
  )
  async update(
    @GetUser('sub') userId: number,
    @Param('id', ParseIntPipe) id: number,
    @Body() request: UpdateUnidadMedidaRequestDto,
  ): Promise<GetUnidadMedidaResponseDto> {
    const updatedUnidad = await this.unidadMedidaService.update(
      userId,
      id,
      request,
    );

    return TransformResponse.fromEntity<GetUnidadMedidaResponseDto>(
      GetUnidadMedidaResponseDto,
      updatedUnidad,
    );
  }

  @Patch(':id/activo')
  @ApiUpdateStatusResponse(
    'Para activar/desactivar una unidad de medida por su Id.',
  )
  async updateStatus(
    @GetUser('sub') userId: number,
    @Param('id', ParseIntPipe) id: number,
    @Body() request: UpdateStatusRequestDto,
  ): Promise<void> {
    return await this.unidadMedidaService.updateStatus(userId, id, request);
  }
}
