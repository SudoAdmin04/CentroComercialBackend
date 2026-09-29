import {
  BadRequestException,
  Injectable,
  Logger,
  NotFoundException,
} from '@nestjs/common';
import { EventEmitter2 } from '@nestjs/event-emitter';
import { InjectRepository } from '@nestjs/typeorm';
import { CreateInventarioRequestDto } from 'src/almacen/dto/inventario/request/create-inventario-request.dto';
import { InventarioPagedRequestDto } from 'src/almacen/dto/inventario/request/get-inventario-paged-request.dto';
import { UpdateInventarioRequestDto } from 'src/almacen/dto/inventario/request/update-inventario-request.dto';
import { Inventario } from 'src/almacen/entities/inventario.entity';
import { IUpdateStockInventario } from 'src/almacen/interfaces/inventario/IUpdateStockInventario.interface';
import { NotificationEventDto } from 'src/common/dtos/notification-event.dto';
import { AppRoles } from 'src/common/enum/app-roles.enum';
import { IPaginatedResponse } from 'src/common/interfaces/paginated-response.interface';
import { NotificationEntities } from 'src/notificaciones/enums/notification-entities.enum';
import { NotificationType } from 'src/notificaciones/enums/notification-types.enum';
import {
  Brackets,
  EntityManager,
  FindOptionsRelations,
  FindOptionsSelect,
  Repository,
} from 'typeorm';

@Injectable()
export class InventarioService {
  private readonly selectOptions: FindOptionsSelect<Inventario> = {
    id: true,
    cantidad: true,
    activo: true,
    almacen: {
      id: true,
      nombre: true,
    },
    producto: {
      id: true,
      nombre: true,
      descripcion: true,
      marca: true,
      numeroSerie: true,
      categoria: {
        id: true,
        nombre: true,
      },
      unidadMedida: {
        id: true,
        nombre: true,
      },
    },
  };

  private readonly relations: FindOptionsRelations<Inventario> = {
    almacen: true,
    producto: {
      categoria: true,
      unidadMedida: true,
    },
  };

  private readonly logger = new Logger(InventarioService.name);

  constructor(
    @InjectRepository(Inventario)
    private readonly inventarioRepository: Repository<Inventario>,

    private readonly eventEmitter: EventEmitter2,
  ) {}

  async createFiltered(
    userId: number,
    almacenId: number,
    request: CreateInventarioRequestDto,
  ): Promise<Inventario> {
    const { productoId, cantidadActual } = request;

    const newEntry = this.inventarioRepository.create({
      almacen: {
        id: almacenId,
      },
      producto: {
        id: productoId,
      },
      cantidad: cantidadActual,
      cantidadMinima: request.cantidadMinima,
      usuario: {
        id: userId,
      },
    });

    await this.inventarioRepository.save(newEntry);

    const entry = await this.inventarioRepository.findOneOrFail({
      select: this.selectOptions,
      where: {
        id: newEntry.id,
      },
      relations: this.relations,
    });

    return entry;
  }

  async findAllPaginatedFiltered(
    almacenId: number,
    request: InventarioPagedRequestDto,
  ): Promise<IPaginatedResponse<Inventario>> {
    const { pagina = 1, registros = 10, buscar, ...filters } = request;

    const skip = (pagina - 1) * registros;

    const filterMap = [
      { key: 'categoriaId', field: 'categoria.id' },
      { key: 'unidadMedidaId', field: 'unidadMedida.id' },
    ];

    const query = this.inventarioRepository
      .createQueryBuilder('inventario')
      .leftJoinAndSelect('inventario.producto', 'producto')
      .leftJoinAndSelect('producto.categoria', 'categoria')
      .leftJoinAndSelect('inventario.almacen', 'almacen')
      .leftJoinAndSelect('producto.unidadMedida', 'unidadMedida')
      .where('inventario.almacenId = :almacenId', { almacenId })
      .select([
        'inventario.id',
        'inventario.cantidad',
        'inventario.cantidadMinima',
        'producto.id',
        'producto.nombre',
        'producto.descripcion',
        'producto.marca',
        'producto.modelo',
        'almacen.id',
        'almacen.nombre',
        'producto.numeroSerie',
        'unidadMedida.id',
        'unidadMedida.nombre',
        'categoria.id',
        'categoria.nombre',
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
          qb.orWhere('producto.nombre ILIKE :term', { term }).orWhere(
            'producto.marca ILIKE :term',
            { term },
          );
        }),
      );
    }

    const [data, total] = await query
      .skip(skip)
      .take(registros)
      .orderBy('producto.id', 'DESC')
      .getManyAndCount();

    return { total, data };
  }

  async updateStock(
    data: IUpdateStockInventario,
    manager?: EntityManager,
  ): Promise<void> {
    const repo = manager
      ? manager.getRepository(Inventario)
      : this.inventarioRepository;

    const currentStock = await repo.findOne({
      where: {
        almacen: {
          id: data.almacenId,
        },
        producto: {
          id: data.productoId,
        },
      },
    });

    if (!currentStock) {
      if (data.tipo === 'RESTAR')
        throw new BadRequestException(
          'No se puede actualizar stock ya que no hay existencias',
        );

      const newStock = repo.create({
        almacen: {
          id: data.almacenId,
        },
        producto: {
          id: data.productoId,
        },
        cantidad: data.cantidad,
        usuario: {
          id: data.usuarioId,
        },
      });

      await repo.save(newStock);

      return;
    }

    if (data.tipo === 'RESTAR') {
      if (currentStock.cantidad === 0)
        throw new BadRequestException(
          'No se puede actualizar stock ya que no hay existencias',
        );

      if (currentStock.cantidad < data.cantidad)
        throw new BadRequestException(
          'No se puede actualizar stock ya que no hay existencias suficientes',
        );

      currentStock.cantidad -= data.cantidad;
    } else {
      currentStock.cantidad += data.cantidad;
    }

    repo.merge(currentStock, {
      usuario: {
        id: data.usuarioId,
      },
    });

    await repo.save(currentStock);
  }

  async findMinimumStockProducts() {
    const query = this.inventarioRepository
      .createQueryBuilder('inventario')
      .leftJoinAndSelect('inventario.almacen', 'almacen')
      .leftJoinAndSelect('inventario.producto', 'producto')
      .select([
        'inventario.id',
        'almacen.id',
        'almacen.nombre',
        'producto.id',
        'producto.nombre',
        'inventario.cantidad',
        'inventario.cantidadMinima',
        'inventario.fechaUltimoAviso',
      ])
      .where('inventario.cantidadMinima IS NOT NULL')
      .andWhere('inventario.activo = :activo', { activo: true })
      .andWhere(
        '(inventario.cantidad - inventario.cantidadMinima) <= :margen',
        { margen: 5 },
      )
      .andWhere(
        "(inventario.fechaUltimoAviso <= CURRENT_DATE - INTERVAL '2 days' OR inventario.fechaUltimoAviso IS NULL)",
      );

    const products = await query
      .orderBy('inventario.cantidad', 'ASC')
      .getMany();

    const updatedProducts: Inventario[] = [];

    for (const product of products) {
      try {
        const notificationEvent: NotificationEventDto = {
          resourceId: product.id,
          emitterUserId: AppRoles.SISTEMA,
          type: NotificationType.INVENTARIO_MINIMO,
          module: NotificationEntities.INVENTARIO,
          message: `El stock del producto ${product.producto.nombre} en el almacen ${product.almacen.nombre} está por debajo del stock mínimo definido.`,
          targetUsers: [],
        };

        this.eventEmitter.emit('inventario.minimum-stock', notificationEvent);

        product.fechaUltimoAviso = new Date();
        updatedProducts.push(product);
      } catch (error) {
        this.logger.error('Error al emitir evento de stock mínimo', error);
      }
    }

    await this.inventarioRepository.save(updatedProducts);
  }

  async update(
    userId: number,
    almacenId: number,
    request: UpdateInventarioRequestDto,
  ): Promise<void> {
    const { inventarioId, cantidadMinima } = request;

    const inventario = await this.inventarioRepository.findOneOrFail({
      where: {
        id: inventarioId,
        activo: true,
        almacen: {
          id: almacenId,
        },
      },
    });

    if (!inventario) {
      throw new NotFoundException(
        `No se encontró registro en el inventario con el id ${inventarioId}`,
      );
    }

    if (inventario.cantidad < cantidadMinima) {
      throw new BadRequestException(
        `El stock actual del producto es menor al stock mínimo que intenta establecer.`,
      );
    }

    inventario.cantidadMinima = cantidadMinima;

    this.inventarioRepository.merge(inventario, {
      usuario: {
        id: userId,
      },
    });

    await this.inventarioRepository.save(inventario);
  }
}
