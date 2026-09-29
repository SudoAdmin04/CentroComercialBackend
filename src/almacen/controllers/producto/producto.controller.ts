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
import { CreateProductoRequestDto } from 'src/almacen/dto/producto/request/create-producto.dto';
import { UpdateProductoRequestDto } from 'src/almacen/dto/producto/request/update-producto.dto';
import { ProductoResponseDto } from 'src/almacen/dto/producto/response/producto-response.dto';
import { GetProductoPagedResponseDto } from 'src/almacen/dto/producto/response/producto-paged-response.dto';
import { ProductoService } from 'src/almacen/services/producto/producto.service';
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
import {
  BaseResponseDto,
  TransformResponse,
} from 'src/common/dtos/base-responses.dto';
import { PaginacionDto } from 'src/common/dtos/paginacion.dto';
import { UpdateStatusRequestDto } from 'src/common/dtos/update-status-request.dto';
import { IBaseController } from 'src/common/interfaces/base-controller.interface';
import { Roles } from 'src/roles/decorators/get-roles.decorator';
import { RolesEnum } from 'src/roles/enums/roles.enum';
import { RolesGuard } from 'src/roles/guards/roles.guard';
import { ApiBadRequestResponse } from '@nestjs/swagger';
import { GetProductoPagedRequestDto } from 'src/almacen/dto/producto/request/get-producto-paged-request.dto';
import { DropdownFillerResponseDto } from 'src/common/dtos/dropdown-filler-response.dto';

@CommonDecorators('Productos', AuthGuard, RolesGuard)
@Roles(RolesEnum.ADMINGOD, RolesEnum.ADMINISTRADOR)
@Controller('producto')
export class ProductoController implements IBaseController<
  CreateProductoRequestDto,
  UpdateProductoRequestDto,
  ProductoResponseDto,
  GetProductoPagedResponseDto
> {
  constructor(private readonly productoService: ProductoService) {}

  @Post()
  @ApiCreateResponse(ProductoResponseDto, 'Para crear un nuevo producto')
  async create(
    @GetUser('sub') userId: number,
    @Body() request: CreateProductoRequestDto,
  ): Promise<ProductoResponseDto> {
    const newProduct = await this.productoService.create(userId, request);

    return TransformResponse.fromEntity<ProductoResponseDto>(
      ProductoResponseDto,
      newProduct,
    );
  }

  @Get('dropdown')
  @ApiGetListResponse(
    DropdownFillerResponseDto,
    'Para obtener lista para dropdown',
  )
  async findAllDropdown(): Promise<DropdownFillerResponseDto[]> {
    return await this.productoService.findAllDropdown();
  }

  @Get('paginacion')
  @ApiGetListResponse(
    GetProductoPagedResponseDto,
    'Para obtener productos de manera paginada.',
    false,
  )
  @ApiBadRequestResponse({
    description: 'Error de validacion en el body',
    type: BaseResponseDto,
  })
  async findAllPaginated(
    @Query() request: GetProductoPagedRequestDto,
  ): Promise<GetProductoPagedResponseDto> {
    const { total, data } =
      await this.productoService.findAllPaginated(request);

    return {
      total,
      data: TransformResponse.fromEntityArray<ProductoResponseDto>(
        ProductoResponseDto,
        data,
      ),
    };
  }

  @Get(':id')
  @ApiGetOneResponse(ProductoResponseDto, 'Para buscar un producto por su ID.')
  async findOneById(
    @Param('id', ParseIntPipe) id: number,
  ): Promise<ProductoResponseDto> {
    const product = await this.productoService.findOneById(id);

    return TransformResponse.fromEntity<ProductoResponseDto>(
      ProductoResponseDto,
      product,
    );
  }

  @Patch(':id')
  @ApiUpdateResponse(
    ProductoResponseDto,
    'Para actualizar los detalles de un producto por su ID.',
  )
  async update(
    @GetUser('sub') userId: number,
    @Param('id', ParseIntPipe) id: number,
    @Body() request: UpdateProductoRequestDto,
  ): Promise<ProductoResponseDto> {
    const updatedProduct = await this.productoService.update(
      userId,
      id,
      request,
    );

    return TransformResponse.fromEntity<ProductoResponseDto>(
      ProductoResponseDto,
      updatedProduct,
    );
  }

  @Patch(':id/activo')
  @ApiUpdateStatusResponse('Para activar/desactivar un producto por su ID.')
  async updateStatus(
    @GetUser('sub') userId: number,
    @Param('id', ParseIntPipe) id: number,
    @Body() request: UpdateStatusRequestDto,
  ): Promise<void> {
    return await this.productoService.updateStatus(userId, id, request);
  }
}
