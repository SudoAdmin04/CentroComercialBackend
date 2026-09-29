import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Query,
  Put,
  ParseIntPipe,
  Param,
} from '@nestjs/common';
import { RolesService } from './roles.service';
import { CreateRoleDto } from './dto/create-role.dto';
import { UpdateRoleDto } from './dto/update-role.dto';
import { PaginacionDto } from '../common/dtos/paginacion.dto';
import {
  ApiConflictResponse,
  ApiCreatedResponse,
  ApiNotFoundResponse,
  ApiOkResponse,
  ApiOperation,
} from '@nestjs/swagger';
import { Rol } from './entities/role.entity';
import { Roles } from './decorators/get-roles.decorator';
import { RolesGuard } from './guards/roles.guard';
import { RolesEnum } from './enums/roles.enum';
import { CommonDecorators } from 'src/common/decorators/common-decorators.decorator';
import { AuthGuard } from 'src/auth/guards/auth.guard';
import { RolResponseDto } from './dto/response/rol-response.dto';
import {
  ApiCreateResponse,
  ApiGetListResponse,
} from 'src/common/decorators/modular-api-responses.decorator';
import { GetUser } from 'src/auth/decorators/get-user.decorator';
import { Transform } from 'class-transformer';
import { TransformResponse } from 'src/common/dtos/base-responses.dto';
import { RolPaginatedResponseDto } from './dto/response/rol-paginated-response.dto';
import { UpdateStatusRequestDto } from 'src/common/dtos/update-status-request.dto';

@Roles(RolesEnum.ADMINGOD, RolesEnum.ADMINISTRADOR)
@CommonDecorators('Roles', AuthGuard, RolesGuard)
@Controller('roles')
export class RolesController {
  constructor(private readonly rolesService: RolesService) {}

  @Post()
  @ApiCreateResponse(RolResponseDto, 'Crear un nuevo rol')
  async crear(
    @Body() createRoleDto: CreateRoleDto,
    @GetUser('sub') sub: number,
  ): Promise<RolResponseDto> {
    const rol = await this.rolesService.crear(createRoleDto, sub);

    return TransformResponse.fromEntity<RolResponseDto>(RolResponseDto, rol);
  }

  @Get()
  @ApiGetListResponse(RolResponseDto, 'Buscar todos los roles')
  async buscar(): Promise<RolResponseDto[]> {
    const roles = await this.rolesService.buscar();

    return TransformResponse.fromEntityArray<RolResponseDto>(
      RolResponseDto,
      roles,
    );
  }

  @Get('paginacion')
  @ApiOperation({ summary: 'Paginación de roles' })
  async paginado(
    @Query() paginacionDto: PaginacionDto,
  ): Promise<RolPaginatedResponseDto> {
    const { total, data } = await this.rolesService.paginado(paginacionDto);

    return {
      total,
      data: TransformResponse.fromEntityArray<RolResponseDto>(
        RolResponseDto,
        data,
      ),
    };
  }

  @Put(':id')
  @ApiOperation({ summary: 'Actualizar un rol' })
  async actualizar(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateRoleDto: UpdateRoleDto,
  ): Promise<RolResponseDto> {
    const rol = await this.rolesService.actualizar(id, updateRoleDto);

    return TransformResponse.fromEntity<RolResponseDto>(RolResponseDto, rol);
  }

  @Patch(':id/activo')
  @ApiOperation({ summary: 'Actualizar activo de un rol' })
  async actualizarActivo(
    @Param('id', ParseIntPipe) id: number,
    @GetUser('sub') sub: number,
    @Body() request: UpdateStatusRequestDto,
  ): Promise<void> {
    return await this.rolesService.actualizarActivo(+id, sub, request);
  }
}
