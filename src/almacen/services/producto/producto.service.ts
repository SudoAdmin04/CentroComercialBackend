import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { CreateProductoRequestDto } from 'src/almacen/dto/producto/request/create-producto.dto';
import { GetProductoPagedRequestDto } from 'src/almacen/dto/producto/request/get-producto-paged-request.dto';
import { UpdateProductoRequestDto } from 'src/almacen/dto/producto/request/update-producto.dto';
import { GetProductoPagedResponseDto } from 'src/almacen/dto/producto/response/producto-paged-response.dto';
import { Producto } from 'src/almacen/entities/producto.entity';
import { DropdownFillerResponseDto } from 'src/common/dtos/dropdown-filler-response.dto';
import { PaginacionDto } from 'src/common/dtos/paginacion.dto';
import { UpdateStatusRequestDto } from 'src/common/dtos/update-status-request.dto';
import { IBaseService } from 'src/common/interfaces/base-service.interface';
import { IPaginatedResponse } from 'src/common/interfaces/paginated-response.interface';
import {
  Brackets,
  FindOptionsRelations,
  FindOptionsSelect,
  FindOptionsWhere,
  ILike,
  In,
  Repository,
} from 'typeorm';

@Injectable()
export class ProductoService implements IBaseService<
  Producto,
  CreateProductoRequestDto,
  UpdateProductoRequestDto
> {
  private readonly selectOptions: FindOptionsSelect<Producto> = {
    id: true,
    nombre: true,
    descripcion: true,
    marca: true,
    modelo: true,
    numeroSerie: true,
    fechaCreacion: true,
    fechaActualizacion: true,
    activo: true,
    unidadMedida: {
      id: true,
      nombre: true,
    },
    categoria: {
      id: true,
      nombre: true,
    },
  };

  private readonly relations: FindOptionsRelations<Producto> = {
    categoria: true,
    unidadMedida: true,
  };

  constructor(
    @InjectRepository(Producto)
    private readonly productoRepository: Repository<Producto>,
  ) {}

  async create(
    userId: number,
    request: CreateProductoRequestDto,
  ): Promise<Producto> {
    const newProduct = this.productoRepository.create({
      ...request,
      usuario: {
        id: userId,
      },
      categoria: {
        id: request.categoriaId,
      },
      unidadMedida: {
        id: request.unidadMedidaId ? request.unidadMedidaId : undefined,
      },
    });

    await this.productoRepository.save(newProduct);

    const product = await this.productoRepository.findOneOrFail({
      where: {
        id: newProduct.id,
      },
      relations: this.relations,
    });

    return product;
  }

  async findAllDropdown(): Promise<DropdownFillerResponseDto[]> {
    const products = await this.productoRepository.find({
      select: {
        id: true,
        nombre: true,
      },
    });

    const labels: DropdownFillerResponseDto[] = products.map((product) => ({
      id: product.id,
      label: product.nombre,
    }));

    return labels;
  }

  async findAllPaginated(
    request: GetProductoPagedRequestDto,
  ): Promise<IPaginatedResponse<Producto>> {
    const { pagina = 1, registros = 10, buscar, ...filters } = request;

    const skip = (pagina - 1) * registros;

    const filterMap = [
      { key: 'categoriaId', field: 'categoria.id' },
      { key: 'unidadMedidaId', field: 'unidadMedida.id' },
    ];

    const query = this.productoRepository
      .createQueryBuilder('producto')
      .leftJoinAndSelect('producto.categoria', 'categoria')
      .leftJoinAndSelect('producto.unidadMedida', 'unidadMedida')
      .select([
        'producto.id',
        'producto.nombre',
        'producto.descripcion',
        'producto.marca',
        'producto.modelo',
        'producto.numeroSerie',
        'producto.activo',
        'producto.fechaCreacion',
        'producto.fechaActualizacion',
        'categoria.id',
        'categoria.nombre',
        'unidadMedida.id',
        'unidadMedida.nombre',
      ]);

    filterMap.forEach(({ key, field }) => {
      const value = filters[key];

      if (value !== undefined && value !== null) {
        query.andWhere(`${field} = :${key}`, { [key]: value });
      }
    });

    if (buscar && buscar.trim() !== '') {
      const term = `%${buscar}%`;

      query.andWhere(
        new Brackets((qb) => {
          qb.where('producto.nombre ILIKE :term', { term })
            .orWhere('producto.marca ILIKE :term', { term })
            .orWhere('producto.modelo ILIKE :term', { term })
            .orWhere('producto.numeroSerie ILIKE :term', { term });
        }),
      );
    }

    const [products, total] = await query
      .skip(skip)
      .take(registros)
      .orderBy('producto.id', 'DESC')
      .getManyAndCount();

    return {
      total,
      data: products,
    };
  }

  async findOneById(id: number): Promise<Producto> {
    const product = await this.productoRepository.findOne({
      select: this.selectOptions,
      where: {
        id: id,
      },
      relations: this.relations,
    });

    if (!product) {
      throw new NotFoundException(`El producto con id ${id} no existe.`);
    }

    return product;
  }

  async update(
    userId: number,
    id: number,
    request: UpdateProductoRequestDto,
  ): Promise<Producto> {
    const product = await this.productoRepository.findOneBy({
      id: id,
    });

    if (!product) {
      throw new NotFoundException(`El producto con id ${id} no existe.`);
    }

    const updatedProduct = this.productoRepository.merge(product, {
      ...request,
      ...(request.unidadMedidaId && {
        unidadMedida: {
          id: request.unidadMedidaId,
        },
      }),
      ...(request.categoriaId && {
        categoria: {
          id: request.categoriaId,
        },
      }),
      usuario: {
        id: userId,
      },
    });

    await this.productoRepository.save(updatedProduct);

    return updatedProduct;
  }

  async updateStatus(
    userId: number,
    id: number,
    request: UpdateStatusRequestDto,
  ): Promise<void> {
    const updatedProduct = await this.productoRepository.update(
      {
        id: id,
      },
      {
        activo: request.activo,
        usuario: {
          id: userId,
        },
      },
    );

    if (updatedProduct.affected === 0) {
      throw new NotFoundException(`El producto con id ${id} no existe.`);
    }
  }

  async validateProducts(productsId: number[]): Promise<void> {
    if (!productsId || productsId.length === 0) {
      return;
    }

    const uniqueIds = Array.from(new Set(productsId));

    const products = await this.productoRepository.find({
      select: {
        id: true,
      },
      where: {
        id: In(uniqueIds),
        activo: true,
      },
    });

    if (products.length !== uniqueIds.length) {
      throw new BadRequestException(
        'Algunos productos de la orden no existen o están inactivos.',
      );
    }
  }
}
