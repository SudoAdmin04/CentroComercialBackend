import {
  Controller,
  Get,
  Post,
  Body,
  Query,
  Param,
  ParseIntPipe,
  Delete,
  SerializeOptions,
} from '@nestjs/common';
import { PermisosService } from './permisos.service';
import { CreatePermisoDto } from './dto/request/create-permiso.dto-request';
import {
  ApiBadRequestResponse,
  ApiForbiddenResponse,
  ApiInternalServerErrorResponse,
  ApiNotFoundResponse,
  ApiOkResponse,
  ApiOperation,
  ApiQuery,
  ApiUnauthorizedResponse,
} from '@nestjs/swagger';
import { RolesGuard } from 'src/roles/guards/roles.guard';
import { Roles } from 'src/roles/decorators/get-roles.decorator';
import { RolesEnum } from 'src/roles/enums/roles.enum';
import { CommonDecorators } from 'src/common/decorators/common-decorators.decorator';
import { AuthGuard } from 'src/auth/guards/auth.guard';
import { GetUser } from 'src/auth/decorators/get-user.decorator';
import {
  ApiCreateResponse,
  ApiGetListResponse,
} from 'src/common/decorators/modular-api-responses.decorator';
import { BaseResponseDto } from 'src/common/dtos/base-responses.dto';
import { CreatePermisoResponseDto } from './dto/response/create-permiso-response.dto';
import { GetPermisoResponseDto } from './dto/response/get-permiso-response.dto';
import { CreatePermisoFullResponseDto } from './dto/response/create-permiso-full-response.dto';
import { CreatePermisoFullRequestDto } from './dto/request/create-permiso-full-request.dto';
import { plainToInstance } from 'class-transformer';
import { SerializedGraph } from '@nestjs/core';

@Roles(RolesEnum.ADMINGOD, RolesEnum.ADMINISTRADOR)
@CommonDecorators('Permisos', AuthGuard, RolesGuard)
@Controller('permisos')
export class PermisosController {
  constructor(private readonly permisosService: PermisosService) {}

  @Post('rol/:rolId')
  @ApiCreateResponse(
    CreatePermisoResponseDto,
    'Para agregar o cambiar permisos de un rol sobre una pantalla',
  )
  @SerializeOptions({ type: CreatePermisoResponseDto })
  async create(
    @Body() createPermisoDto: CreatePermisoDto,
    @Param('rolId', ParseIntPipe) rolId: number,
    @GetUser('sub') sub: number,
  ): Promise<CreatePermisoResponseDto> {
    return await this.permisosService.crearPermisos(
      sub,
      rolId,
      createPermisoDto,
    );
  }

  @Get('rol/:rolId')
  @ApiQuery({
    name: 'buscar',
    required: false,
    default: null,
    description: 'Buscar por nombre de pantalla',
  })
  @ApiGetListResponse(
    GetPermisoResponseDto,
    'Listado de permisos asignados por rol',
  )
  @SerializeOptions({ type: GetPermisoResponseDto })
  async buscarPorRolId(
    @Param('rolId', ParseIntPipe) rolId: number,
    @Query('buscar') buscar?: string,
  ) {
    return await this.permisosService.buscarPorRolId(rolId, buscar);
  }

  @Post('rol/:rolId/asignar-todos')
  @ApiCreateResponse(
    CreatePermisoFullResponseDto,
    'Para asignar todos los permisos de pantallas a un rol',
  )
  @SerializeOptions({ type: CreatePermisoFullResponseDto })
  async crearPermisosFull(
    @Param('rolId', ParseIntPipe) rolId: number,
    @Body() payload: CreatePermisoFullRequestDto,
    @GetUser('sub') sub: number,
  ) {
    const permisos = await this.permisosService.crearPermisosFull(
      sub,
      rolId,
      payload,
    );

    return {
      rolId,
      pantallas: permisos,
    };
  }

  @Delete('rol/:rolId')
  @ApiOperation({ summary: 'Eliminar todos los permisos de un rol' })
  @ApiOkResponse({
    description: 'Permisos eliminados correctamente',
  })
  @ApiNotFoundResponse({
    description: 'No existen permisos para el rol proporcionado',
    type: BaseResponseDto,
  })
  @ApiBadRequestResponse({
    description: 'ID de rol inválido',
    schema: {
      properties: {
        message: {
          example: 'El ID de rol es inválido',
        },
        statusCode: {
          example: 404,
        },
      },
    },
  })
  @ApiUnauthorizedResponse({
    description: 'Token JWT inválido o expirado',
    type: BaseResponseDto,
  })
  @ApiForbiddenResponse({
    description: 'No tienes permisos para esta acción',
    type: BaseResponseDto,
  })
  @ApiInternalServerErrorResponse({
    description: 'Error interno del servidor',
    schema: {
      properties: {
        message: {
          example: 'Error interno del servidor',
        },
        statusCode: {
          example: 500,
        },
      },
    },
  })
  async eliminarPermisos(@Param('rolId', ParseIntPipe) rolId: number) {
    return await this.permisosService.eliminarPermisos(rolId);
  }
}
