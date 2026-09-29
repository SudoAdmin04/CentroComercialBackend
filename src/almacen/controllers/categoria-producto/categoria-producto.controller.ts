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
import { CreateCategoriaProductoRequestDto } from 'src/almacen/dto/categoria-producto/request/create-categoria-producto.dto';
import { UpdateCategoriaProductoRequestDto } from 'src/almacen/dto/categoria-producto/request/update-categoria-producto.dto';
import { CategoriaProductoPagedResponseDto } from 'src/almacen/dto/categoria-producto/response/categoria-producto-paged-response.dto';
import { CategoriaProductoResponseDto } from 'src/almacen/dto/categoria-producto/response/categoria-producto-response.dto';
import { CategoriaProductoService } from 'src/almacen/services/categoria-producto/categoria-producto.service';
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

@CommonDecorators('Categorias Productos', AuthGuard, RolesGuard)
@Roles(RolesEnum.ADMINGOD, RolesEnum.ADMINISTRADOR)
@Controller('categoria-producto')
export class CategoriaProductoController implements IBaseController<
  CreateCategoriaProductoRequestDto,
  UpdateCategoriaProductoRequestDto,
  CategoriaProductoResponseDto,
  CategoriaProductoPagedResponseDto
> {
  constructor(
    private readonly categoriaProductoService: CategoriaProductoService,
  ) {}

  @Post()
  @ApiCreateResponse(
    CategoriaProductoResponseDto,
    'Para crear una categoria para productos',
  )
  async create(
    @GetUser('sub') userId: number,
    @Body() request: CreateCategoriaProductoRequestDto,
  ): Promise<CategoriaProductoResponseDto> {
    const newCategory = await this.categoriaProductoService.create(
      userId,
      request,
    );

    return TransformResponse.fromEntity<CategoriaProductoResponseDto>(
      CategoriaProductoResponseDto,
      newCategory,
    );
  }

  @Get('dropdown')
  @ApiGetListResponse(
    DropdownFillerResponseDto,
    'Para obter lista para dropdown.',
  )
  async findAllDropdown(): Promise<DropdownFillerResponseDto[]> {
    return await this.categoriaProductoService.findAllDropdown();
  }

  @Get('paginacion')
  @ApiGetListResponse(
    CategoriaProductoPagedResponseDto,
    'Para obtener categorias de productos de manera paginada',
    false,
  )
  async findAllPaginated(
    @Query() request: PaginacionDto,
  ): Promise<CategoriaProductoPagedResponseDto> {
    const { total, data } =
      await this.categoriaProductoService.findAllPaginated(request);

    return {
      total,
      data: TransformResponse.fromEntityArray<CategoriaProductoResponseDto>(
        CategoriaProductoResponseDto,
        data,
      ),
    };
  }

  @Get(':id')
  @ApiGetOneResponse(
    CategoriaProductoResponseDto,
    'Para buscar una categoria de producto por ID',
  )
  async findOneById(
    @Param('id', ParseIntPipe) id: number,
  ): Promise<CategoriaProductoResponseDto> {
    const category = await this.categoriaProductoService.findOneById(id);

    return TransformResponse.fromEntity<CategoriaProductoResponseDto>(
      CategoriaProductoResponseDto,
      category,
    );
  }

  @Patch(':id')
  @ApiUpdateResponse(
    CategoriaProductoResponseDto,
    'Para actualizar los detalles de una categoria de producto por ID',
  )
  async update(
    @GetUser('sub') userId: number,
    @Param('id', ParseIntPipe) id: number,
    @Body() request: UpdateCategoriaProductoRequestDto,
  ): Promise<CategoriaProductoResponseDto> {
    const updatedCategory = await this.categoriaProductoService.update(
      userId,
      id,
      request,
    );

    return TransformResponse.fromEntity<CategoriaProductoResponseDto>(
      CategoriaProductoResponseDto,
      updatedCategory,
    );
  }

  @Patch(':id/activo')
  @ApiUpdateStatusResponse('Para acivar/desactivar una categoria de productos.')
  async updateStatus(
    @GetUser('sub') userId: number,
    @Param('id', ParseIntPipe) id: number,
    @Body() request: UpdateStatusRequestDto,
  ): Promise<void> {
    await this.categoriaProductoService.updateStatus(userId, id, request);
  }
}
