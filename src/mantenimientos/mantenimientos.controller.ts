import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  Query,
  ParseIntPipe,
} from '@nestjs/common';
import { MantenimientosService } from './mantenimientos.service';
import { CreateMantenimientoDto } from './dto/request/create-mantenimiento.dto';
import { UpdateMantenimientoDto } from './dto/request/update-mantenimiento.dto';
import { CommonDecorators } from 'src/common/decorators/common-decorators.decorator';
import { RolesGuard } from 'src/roles/guards/roles.guard';
import { AuthGuard } from 'src/auth/guards/auth.guard';
import { Roles } from 'src/roles/decorators/get-roles.decorator';
import { RolesEnum } from 'src/roles/enums/roles.enum';
import {
  ApiCreateResponse,
  ApiGetListResponse,
  ApiUpdateResponse,
  ApiUpdateStatusResponse,
} from 'src/common/decorators/modular-api-responses.decorator';
import { GetUser } from 'src/auth/decorators/get-user.decorator';
import { IBaseController } from 'src/common/interfaces/base-controller.interface';
import { MantenimientoResponseDto } from './dto/response/mantenimiento-response.dto';
import { GetMantenimientoPagedResponseDto } from './dto/response/get-mantenimiento-paged-response.dto';
import { TransformResponse } from 'src/common/dtos/base-responses.dto';
import { GetMantenimientoPagedRequestDto } from './dto/request/get-mantenimiento-paged-request.dto';
import { Mantenimiento } from './entities/mantenimiento.entity';
import { UpdateStatusRequestDto } from 'src/common/dtos/update-status-request.dto';

@CommonDecorators('Mantenimientos Preventivos', AuthGuard, RolesGuard)
@Roles(RolesEnum.ADMINGOD, RolesEnum.ADMINISTRADOR)
@Controller('mantenimientos')
export class MantenimientosController implements IBaseController<
  CreateMantenimientoDto,
  UpdateMantenimientoDto,
  MantenimientoResponseDto,
  GetMantenimientoPagedResponseDto
> {
  constructor(private readonly mantenimientosService: MantenimientosService) {}

  @Post()
  @ApiCreateResponse(
    MantenimientoResponseDto,
    'Para crear un mantenimiento preventivo',
  )
  async create(
    @GetUser('sub') userId: number,
    @Body() request: CreateMantenimientoDto,
  ): Promise<MantenimientoResponseDto> {
    const newMantenimiento = await this.mantenimientosService.create(
      userId,
      request,
    );

    return TransformResponse.fromEntity<MantenimientoResponseDto>(
      MantenimientoResponseDto,
      newMantenimiento,
    );
  }

  @Get('paginacion')
  @ApiGetListResponse(
    GetMantenimientoPagedResponseDto,
    'Para obtener listado de mantenimientos preventivos de manera paginada.',
    false,
  )
  async findAllPaginated(
    @Query() request: GetMantenimientoPagedRequestDto,
  ): Promise<GetMantenimientoPagedResponseDto> {
    const { data, total } =
      await this.mantenimientosService.findAllPaginated(request);

    return {
      total,
      data: TransformResponse.fromEntity<MantenimientoResponseDto>(
        MantenimientoResponseDto,
        data,
      ),
    };
  }

  @Patch(':id')
  @ApiUpdateResponse(
    MantenimientoResponseDto,
    'Para actualizar los detalles de un mantenimiento por su Id',
  )
  async update(
    @GetUser('sub') userId: number,
    @Param('id', ParseIntPipe)
    id: number,
    @Body() request: UpdateMantenimientoDto,
  ): Promise<MantenimientoResponseDto> {
    const updatedMantenimiento = await this.mantenimientosService.update(
      userId,
      id,
      request,
    );

    return TransformResponse.fromEntity<MantenimientoResponseDto>(
      MantenimientoResponseDto,
      updatedMantenimiento,
    );
  }

  @Patch(':id/activo')
  @ApiUpdateStatusResponse('Para activar/desactivar un mantenimiento.')
  async updateStatus(
    @GetUser('sub') userId: number,
    @Param('id', ParseIntPipe) id: number,
    @Body() request: UpdateStatusRequestDto,
  ): Promise<void> {
    await this.mantenimientosService.updateStatus(userId, id, request);
    return;
  }
}
