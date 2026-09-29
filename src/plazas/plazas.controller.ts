import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Put,
  Query,
  ParseIntPipe,
} from '@nestjs/common';
import { PlazasService } from './plazas.service';

import { PaginacionDto } from 'src/common/dtos/paginacion.dto';
import { GetUser } from 'src/auth/decorators/get-user.decorator';
import { Roles } from 'src/roles/decorators/get-roles.decorator';
import { RolesEnum } from 'src/roles/enums/roles.enum';
import { RolesGuard } from 'src/roles/guards/roles.guard';
import { CreatePlazaDto } from './dto/request/create-plaza.dto';
import { UpdatePlazaDto } from './dto/request/update-plaza.dto';
import { PlazaResponseDto } from './dto/response/plaza-response.dto';
import {
  ApiCreateResponse,
  ApiGetListResponse,
  ApiGetOneResponse,
  ApiUpdateResponse,
  ApiUpdateStatusResponse,
} from 'src/common/decorators/modular-api-responses.decorator';
import { CommonDecorators } from 'src/common/decorators/common-decorators.decorator';
import { AuthGuard } from 'src/auth/guards/auth.guard';
import { PlazaPaginatedResponseDto } from './dto/response/paginated-response.dto';
import { TransformResponse } from 'src/common/dtos/base-responses.dto';
import { Transform } from 'class-transformer';
import { UpdateStatusRequestDto } from 'src/common/dtos/update-status-request.dto';

@Roles(RolesEnum.ADMINISTRADOR, RolesEnum.ADMINGOD, RolesEnum.VISITA)
@CommonDecorators('Plazas', AuthGuard, RolesGuard)
@Controller('plazas')
export class PlazasController {
  constructor(private readonly plazasService: PlazasService) {}

  @Post()
  @ApiCreateResponse(PlazaResponseDto, 'Crear una nueva plaza en el catálogo')
  async create(
    @Body() createPlazaDto: CreatePlazaDto,
    @GetUser('sub') sub: number,
  ) {
    const plaza = await this.plazasService.create(sub, createPlazaDto);

    return TransformResponse.fromEntity<PlazaResponseDto>(
      PlazaResponseDto,
      plaza,
    );
  }

  @Get()
  @ApiGetListResponse(
    PlazaResponseDto,
    'Busca todas las plazas registradas en el catálogo',
  )
  async findAll(): Promise<PlazaResponseDto[]> {
    const plazas = await this.plazasService.findAll();

    return TransformResponse.fromEntityArray<PlazaResponseDto>(
      PlazaResponseDto,
      plazas,
    );
  }

  @Get('paginacion')
  @ApiGetListResponse(
    PlazaPaginatedResponseDto,
    'Obtener todas las plazas de manera paginada',
    false,
  )
  async paginado(
    @Query() paginacionDto: PaginacionDto,
  ): Promise<PlazaPaginatedResponseDto> {
    const { total, data } =
      await this.plazasService.findAllPaginated(paginacionDto);

    return {
      total: total,
      data: TransformResponse.fromEntity<PlazaResponseDto>(
        PlazaResponseDto,
        data,
      ),
    };
  }

  @Get(':id')
  @ApiGetOneResponse(PlazaResponseDto, 'Busca una plaza por su id')
  async findOne(@Param('id', ParseIntPipe) id: number) {
    const plaza = await this.plazasService.findOne(+id);

    return TransformResponse.fromEntity<PlazaResponseDto>(
      PlazaResponseDto,
      plaza,
    );
  }

  @Put(':id')
  @ApiUpdateResponse(PlazaResponseDto, 'Actualiza una plaza por su id')
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updatePlazaDto: UpdatePlazaDto,
    @GetUser('sub') sub: number,
  ): Promise<PlazaResponseDto> {
    const plaza = await this.plazasService.update(sub, id, updatePlazaDto);

    return TransformResponse.fromEntity<PlazaResponseDto>(
      PlazaResponseDto,
      plaza,
    );
  }

  @Patch(':id/activo')
  @ApiUpdateStatusResponse('Para activar/desactivar una plaza')
  async updateActivo(
    @Param('id', ParseIntPipe) id: number,
    @Body() request: UpdateStatusRequestDto,
    @GetUser('sub') sub: number,
  ): Promise<void> {
    return await this.plazasService.updateStatus(sub, id, request);
  }
}
