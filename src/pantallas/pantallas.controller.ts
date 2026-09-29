import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Query,
  Put,
  ParseIntPipe,
} from '@nestjs/common';
import { PantallasService } from './pantallas.service';
import { CreatePantallaDto } from './dto/create-pantalla.dto';
import { UpdatePantallaDto } from './dto/update-pantalla.dto';
import { PaginacionDto } from '../common/dtos/paginacion.dto';
import { ApiBadRequestResponse, ApiOperation } from '@nestjs/swagger';
import { RolesGuard } from 'src/roles/guards/roles.guard';
import { Roles } from 'src/roles/decorators/get-roles.decorator';
import { RolesEnum } from 'src/roles/enums/roles.enum';
import { CommonDecorators } from 'src/common/decorators/common-decorators.decorator';
import { AuthGuard } from 'src/auth/guards/auth.guard';
import {
  ApiCreateResponse,
  ApiGetListResponse,
  ApiGetOneResponse,
  ApiUpdateResponse,
} from 'src/common/decorators/modular-api-responses.decorator';
import {
  BaseResponseDto,
  TransformResponse,
} from 'src/common/dtos/base-responses.dto';
import { PantallaResponseDto } from './dto/response/pantalla-response';
import { PantallaPaginatedResponseDto } from './dto/response/pantalla-paginated-response.dto';
import { Transform } from 'class-transformer';
import { Pantalla } from './entities/pantalla.entity';
import { UpdateStatusRequestDto } from 'src/common/dtos/update-status-request.dto';

@Roles(RolesEnum.ADMINGOD, RolesEnum.ADMINISTRADOR)
@CommonDecorators('Pantallas', AuthGuard, RolesGuard)
@Controller('pantallas')
export class PantallasController {
  constructor(private readonly pantallasService: PantallasService) {}

  @Post()
  @ApiCreateResponse(PantallaResponseDto, 'Para crear una pantalla nueva')
  async crear(
    @Body() createPantallaDto: CreatePantallaDto,
  ): Promise<PantallaResponseDto> {
    const pantalla = await this.pantallasService.crear(createPantallaDto);

    return TransformResponse.fromEntity<PantallaResponseDto>(
      PantallaResponseDto,
      pantalla,
    );
  }

  @Get()
  @ApiGetListResponse(
    PantallaResponseDto,
    'Para obtener listado total de pantallas',
  )
  buscar() {
    return this.pantallasService.buscar();
  }

  @Get('paginacion')
  @ApiGetListResponse(
    PantallaPaginatedResponseDto,
    'Para obtener listado de paginas de manera paginada',
    false,
  )
  @ApiBadRequestResponse({
    description: 'Cuerpo de solicitud invalido.',
    type: BaseResponseDto,
  })
  async paginado(
    @Query() paginacionDto: PaginacionDto,
  ): Promise<PantallaPaginatedResponseDto> {
    const { data, total } = await this.pantallasService.paginado(paginacionDto);

    return {
      total,
      data: TransformResponse.fromEntityArray<PantallaResponseDto>(
        PantallaResponseDto,
        data,
      ),
    };
  }

  @Get(':id')
  @ApiGetOneResponse(PantallaResponseDto, 'Busca una pantalla por id')
  @ApiBadRequestResponse({
    description: 'Cuerpo de solicitud invalido.',
    type: BaseResponseDto,
  })
  async buscarPorId(
    @Param('id', ParseIntPipe) id: number,
  ): Promise<PantallaResponseDto> {
    const pantalla = await this.pantallasService.buscarPorId(+id);

    return TransformResponse.fromEntity<PantallaResponseDto>(
      PantallaResponseDto,
      pantalla,
    );
  }

  @Put(':id')
  @ApiUpdateResponse(PantallaResponseDto, 'Para actualizar pantallas')
  async actualizar(
    @Param('id', ParseIntPipe) id: number,
    @Body() updatePantallaDto: UpdatePantallaDto,
  ): Promise<PantallaResponseDto> {
    const pantalla = await this.pantallasService.actualizar(
      +id,
      updatePantallaDto,
    );

    return TransformResponse.fromEntity<PantallaResponseDto>(
      PantallaResponseDto,
      pantalla,
    );
  }

  @Patch(':id/activo')
  @ApiOperation({
    summary: 'Para activar/desactivar pantallas',
  })
  async actualizarActivo(
    @Param('id', ParseIntPipe) id: number,
    @Body() request: UpdateStatusRequestDto,
  ): Promise<void> {
    await this.pantallasService.actualizarActivo(+id, request);
  }

  @Get('menu/rol')
  @ApiGetListResponse(PantallaResponseDto, 'Busca las pantallas por rolId')
  @ApiBadRequestResponse({
    description: 'Cuerpo de solicitud invalido.',
    type: BaseResponseDto,
  })
  async buscarMenuPorRolId(@Query('rolId', ParseIntPipe) rolId: number) {
    const pantallas = await this.pantallasService.buscarPorRolId(rolId);

    return TransformResponse.fromEntityArray<PantallaResponseDto>(
      PantallaResponseDto,
      pantallas,
    );
  }

  @Get('menu/padres')
  @ApiGetListResponse(PantallaResponseDto, 'Busca las pantallas por padreId')
  @ApiBadRequestResponse({
    description: 'Cuerpo de solicitud invalido.',
    type: BaseResponseDto,
  })
  async buscarMenuPorPadres(@Query('padreId', ParseIntPipe) padreId: number) {
    const pantallas = await this.pantallasService.buscarPorPadres(padreId);

    return TransformResponse.fromEntityArray<PantallaResponseDto>(
      PantallaResponseDto,
      pantallas,
    );
  }
}
