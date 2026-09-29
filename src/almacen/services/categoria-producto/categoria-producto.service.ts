import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { CreateCategoriaProductoRequestDto } from 'src/almacen/dto/categoria-producto/request/create-categoria-producto.dto';
import { UpdateCategoriaProductoRequestDto } from 'src/almacen/dto/categoria-producto/request/update-categoria-producto.dto';
import { CategoriaProductoResponseDto } from 'src/almacen/dto/categoria-producto/response/categoria-producto-response.dto';
import { CategoriaProducto } from 'src/almacen/entities/categoria-producto.entity';
import { DropdownFillerResponseDto } from 'src/common/dtos/dropdown-filler-response.dto';
import { PaginacionDto } from 'src/common/dtos/paginacion.dto';
import { UpdateStatusRequestDto } from 'src/common/dtos/update-status-request.dto';
import { IBaseService } from 'src/common/interfaces/base-service.interface';
import { IPaginatedResponse } from 'src/common/interfaces/paginated-response.interface';
import { FindOptionsWhere, ILike, Repository } from 'typeorm';

@Injectable()
export class CategoriaProductoService implements IBaseService<
  CategoriaProducto,
  CreateCategoriaProductoRequestDto,
  UpdateCategoriaProductoRequestDto
> {
  constructor(
    @InjectRepository(CategoriaProducto)
    private readonly categoriaProductoRepository: Repository<CategoriaProducto>,
  ) {}

  async create(
    userId: number,
    request: CreateCategoriaProductoRequestDto,
  ): Promise<CategoriaProducto> {
    const newCategory = this.categoriaProductoRepository.create({
      ...request,
      usuario: {
        id: userId,
      },
    });

    return await this.categoriaProductoRepository.save(newCategory);
  }

  async findAllDropdown(): Promise<DropdownFillerResponseDto[]> {
    const categories = await this.categoriaProductoRepository.find({
      select: {
        id: true,
        nombre: true,
      },
      where: {
        activo: true,
      },
      order: {
        id: 'DESC',
      },
    });

    const labels: DropdownFillerResponseDto[] = categories.map((c) => ({
      id: c.id,
      label: c.nombre,
    }));

    return labels;
  }

  async findAllPaginated(
    request: PaginacionDto,
  ): Promise<IPaginatedResponse<CategoriaProducto>> {
    const { pagina = 1, registros = 10, buscar } = request;

    const skip = (pagina - 1) * registros;

    const where: FindOptionsWhere<CategoriaProducto>[] = [
      {
        nombre: ILike(`%${buscar}%`),
      },
    ];

    const categories = await this.categoriaProductoRepository.find({
      where: buscar ? where : {},
      skip,
      take: registros,
      order: {
        id: 'DESC',
      },
    });

    const total = await this.categoriaProductoRepository.count({
      where: buscar ? where : {},
    });

    return {
      total,
      data: categories,
    };
  }

  async findOneById(id: number): Promise<CategoriaProducto> {
    const category = await this.categoriaProductoRepository.findOne({
      where: {
        id,
      },
    });

    if (!category) {
      throw new NotFoundException(`La categoría con el id ${id} no existe.`);
    }

    return category;
  }

  async update(
    userId: number,
    id: number,
    request: UpdateCategoriaProductoRequestDto,
  ): Promise<CategoriaProducto> {
    const category = await this.categoriaProductoRepository.findOneBy({ id });

    if (!category) {
      throw new NotFoundException(`La categoria con Id ${id} no existe.`);
    }

    const updatedCategory = this.categoriaProductoRepository.merge(category, {
      ...request,
      usuario: {
        id: userId,
      },
    });

    return await this.categoriaProductoRepository.save(updatedCategory);
  }

  async updateStatus(
    userId: number,
    id: number,
    request: UpdateStatusRequestDto,
  ): Promise<void> {
    const category = await this.categoriaProductoRepository.findOneBy({ id });

    const updatedCategory = await this.categoriaProductoRepository.update(
      {
        id,
      },
      {
        activo: request.activo,
        usuario: {
          id: userId,
        },
      },
    );

    if (updatedCategory.affected === 0) {
      throw new NotFoundException(`La categoria con el id ${id} no existe.`);
    }
  }
}
