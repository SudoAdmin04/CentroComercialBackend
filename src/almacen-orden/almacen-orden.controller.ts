import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  Query,
  ParseEnumPipe,
  ParseIntPipe,
} from '@nestjs/common';
import { AlmacenOrdenService } from './almacen-orden.service';
import { CreateAlmacenOrdenRequestDto } from './dto/request/create-almacen-orden.dto';
import { UpdateAlmacenOrdenRequestDto } from './dto/request/update-almacen-orden.dto';
import { GetUser } from 'src/auth/decorators/get-user.decorator';
import { CommonDecorators } from 'src/common/decorators/common-decorators.decorator';
import { Roles } from 'src/roles/decorators/get-roles.decorator';
import { RolesEnum } from 'src/roles/enums/roles.enum';
import {
  ApiCreateResponse,
  ApiGetListResponse,
  ApiUpdateResponse,
  ApiUpdateStatusResponse,
} from 'src/common/decorators/modular-api-responses.decorator';
import { CreateAlmacenOrdenResponseDto } from './dto/response/create-almacen-orden-response.dto';
import {
  BaseResponseDto,
  TransformResponse,
} from 'src/common/dtos/base-responses.dto';
import { AuthGuard } from 'src/auth/guards/auth.guard';
import { RolesGuard } from 'src/roles/guards/roles.guard';
import { GetAlmacenOrdenPagedRequestDto } from './dto/request/get-almacen-orden-paged-request.dto';
import { ApiBadRequestResponse, ApiQuery } from '@nestjs/swagger';
import { GetAlmacenPagedResponseDto } from 'src/almacen/dto/almacen/response/get-almacen-paged.dto';
import { AlmacenOrdenPagedResponseDto } from './dto/response/get-almacen-orden-paged-response.dto';
import { AlmacenOrdenResponseDto } from './dto/response/get-almacen-orden-response.dto';
import { IBaseController } from 'src/common/interfaces/base-controller.interface';
import { UpdateStatusRequestDto } from 'src/common/dtos/update-status-request.dto';
import { AlmacenOrdenStatus } from './enum/almacen-orden-status.enum';
import { UpdateAlmacenOrdenStatusRequestDto } from './dto/request/update-almacen-orden-status.dto';

@CommonDecorators('Almacen Ordenes', AuthGuard, RolesGuard)
@Roles(RolesEnum.ADMINGOD, RolesEnum.ADMINISTRADOR)
@Controller('almacen-orden')
export class AlmacenOrdenController implements IBaseController<
  CreateAlmacenOrdenRequestDto,
  UpdateAlmacenOrdenRequestDto,
  AlmacenOrdenResponseDto,
  AlmacenOrdenPagedResponseDto
> {
  constructor(private readonly almacenOrdenService: AlmacenOrdenService) {}

  @Post()
  @ApiCreateResponse(
    CreateAlmacenOrdenResponseDto,
    'Para crear una orden de productos en un almacen',
  )
  async createOrder(
    @GetUser('sub') userId: number,
    @Body() createAlmacenOrdenDto: CreateAlmacenOrdenRequestDto,
  ): Promise<CreateAlmacenOrdenResponseDto> {
    const newOrder = await this.almacenOrdenService.create(
      userId,
      createAlmacenOrdenDto,
    );

    return TransformResponse.fromEntity<CreateAlmacenOrdenResponseDto>(
      CreateAlmacenOrdenResponseDto,
      newOrder,
    );
  }

  @Get('paginacion')
  @ApiGetListResponse(
    AlmacenOrdenPagedResponseDto,
    'Para obtener las ordenes de almacen de manera paginada.',
    false,
  )
  @ApiBadRequestResponse({
    description: 'Error de validacion en el body',
    type: BaseResponseDto,
  })
  async findAllPaginated(
    @Query() request: GetAlmacenOrdenPagedRequestDto,
  ): Promise<AlmacenOrdenPagedResponseDto> {
    const response =
      await this.almacenOrdenService.findAllPaginatedFiltered(request);

    return {
      total: response.total,
      data: response.data,
      ordenesEntrada: response.ordenesEntrada,
      ordenesSalida: response.ordenesSalida,
      alertas: response.alertas,
    };
  }

  @Patch(':id')
  @ApiUpdateResponse(
    AlmacenOrdenResponseDto,
    'Para editar los detalles de una orden de almacen.',
  )
  async updateTest(
    @GetUser('sub') userId: number,
    @Param('id') id: number,
    @Body() request: UpdateAlmacenOrdenRequestDto,
  ): Promise<AlmacenOrdenResponseDto> {
    return await this.almacenOrdenService.updateOrder(userId, id, request);
  }

  @Patch(':id/estatus')
  @ApiUpdateStatusResponse('Para actualizar el estatus de una orden')
  async updateStatusOrder(
    @GetUser('sub') userId: number,
    @Param('id', ParseIntPipe) id: number,
    @Query() request: UpdateAlmacenOrdenStatusRequestDto,
  ): Promise<void> {
    return await this.almacenOrdenService.updateStatusOrder(
      userId,
      id,
      request,
    );
  }

  // @Get(':id')
  // findOne(@Param('id') id: string) {
  //   return this.almacenOrdenService.findOne(+id);
  // }

  // @Patch(':id')
  // update(
  //   @Param('id') id: string,
  //   @Body() updateAlmacenOrdenDto: UpdateAlmacenOrdenDto,
  // ) {
  //   return this.almacenOrdenService.update(+id, updateAlmacenOrdenDto);
  // }

  // @Delete(':id')
  // remove(@Param('id') id: string) {
  //   return this.almacenOrdenService.remove(+id);
  // }
}
