import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { AlmacenOrden } from './entities/almacen-orden.entity';
import { CreateAlmacenOrdenRequestDto } from './dto/request/create-almacen-orden.dto';
import { InjectRepository } from '@nestjs/typeorm';
import {
  Repository,
  DataSource,
  Brackets,
  FindOptionsSelect,
  FindOptionsRelations,
} from 'typeorm';
import { AlmacenOrdenDetalle } from './entities/almacen-orden-detalle.entity';
import { getStringDate } from 'src/common/helpers/date/get-string-date';
import { IBaseService } from 'src/common/interfaces/base-service.interface';
import { UpdateAlmacenOrdenRequestDto } from './dto/request/update-almacen-orden.dto';
import { GetAlmacenOrdenPagedRequestDto } from './dto/request/get-almacen-orden-paged-request.dto';
import { AlmacenOrdenResponseDto } from './dto/response/get-almacen-orden-response.dto';
import { AlmacenOrdenStatus } from './enum/almacen-orden-status.enum';
import { InventarioService } from 'src/almacen/services/inventario/inventario.service';
import { AlmacenOrdenType } from './enum/almacen-orden-types.enum';
import { IUpdateStockInventario } from 'src/almacen/interfaces/inventario/IUpdateStockInventario.interface';
import { UpdateAlmacenOrdenStatusRequestDto } from './dto/request/update-almacen-orden-status.dto';
import { ProductoService } from 'src/almacen/services/producto/producto.service';
import { IAlmacenOrdenPagedResponse } from './interfaces/IAlmacenOrdenPagedResponse.interface';
import { Almacen } from 'src/almacen/entities/almacen.entity';

@Injectable()
export class AlmacenOrdenService implements IBaseService<
  AlmacenOrden,
  CreateAlmacenOrdenRequestDto,
  UpdateAlmacenOrdenRequestDto
> {
  private readonly selectOptions: FindOptionsSelect<AlmacenOrden> = {
    id: true,
    folio: true,
    tipo: true,
    estatus: true,
    observaciones: true,
    montoTotal: true,
    fechaActualizacion: true,
    fechaCreacion: true,
    almacen: {
      id: true,
      nombre: true,
    },
    usuario: {
      id: true,
      nombreUsuario: true,
    },
    usuarioAutoriza: {
      id: true,
      nombreUsuario: true,
    },
    detalles: {
      id: true,
      cantidad: true,
      costoUnitario: true,
      producto: {
        id: true,
        nombre: true,
        unidadMedida: {
          id: true,
          nombre: true,
        },
      },
    },
  };

  private readonly relations: FindOptionsRelations<AlmacenOrden> = {
    detalles: {
      producto: {
        unidadMedida: true,
      },
    },
    usuario: true,
    usuarioAutoriza: true,
    almacen: true,
  };

  constructor(
    @InjectRepository(AlmacenOrden)
    private readonly almacenOrdenRepository: Repository<AlmacenOrden>,

    private readonly productoService: ProductoService,

    private readonly inventarioService: InventarioService,

    private dataSource: DataSource,
  ) {}

  async create(
    userId: number,
    request: CreateAlmacenOrdenRequestDto,
  ): Promise<AlmacenOrden> {
    const { detalles, ...orden } = request;

    if (detalles.length === 0) {
      throw new BadRequestException(
        'Una orden debe tener al menos un producto solicitado.',
      );
    }

    const result = await this.dataSource.transaction(async (manager) => {
      const formattedDate = getStringDate();
      const folio = `AO-${orden.almacenId}-${formattedDate}`;

      let total = 0;

      const productsId = detalles.map((detail) => detail.productoId);

      await this.productoService.validateProducts(productsId);

      const details = detalles.map((detail) => {
        const subtotal = detail.cantidad * detail.costoUnitario;

        total += subtotal;

        return manager.create(AlmacenOrdenDetalle, {
          producto: {
            id: detail.productoId,
          },
          subtotal: subtotal,
          cantidad: detail.cantidad,
          costoUnitario: detail.costoUnitario,
          usuario: {
            id: userId,
          },
        });
      });

      const createdOrder = manager.create(AlmacenOrden, {
        ...orden,
        observaciones: request.observaciones ?? undefined,
        folio: folio,
        montoTotal: total,
        usuario: {
          id: userId,
        },
        detalles: details,
      });

      await manager.save(createdOrder);

      return createdOrder;
    });

    const createdOrder = await this.almacenOrdenRepository.findOneOrFail({
      select: {
        id: true,
        folio: true,
        estatus: true,
        observaciones: true,
        montoTotal: true,
        almacen: {
          id: true,
          nombre: true,
        },
      },
      where: {
        id: result.id,
      },
      relations: {
        almacen: true,
      },
    });

    return createdOrder;
  }

  async findAllPaginatedFiltered(
    request: GetAlmacenOrdenPagedRequestDto,
  ): Promise<IAlmacenOrdenPagedResponse<AlmacenOrdenResponseDto>> {
    const { pagina = 1, registros = 10, buscar, ...filters } = request;

    const skip = (pagina - 1) * registros;

    const filterMap = [
      { key: 'tipo', field: 'almacenOrden.tipo' },
      { key: 'estatus', field: 'almacenOrden.estatus' },
      { key: 'autorizadoId', field: 'almacenOrden.autorizaId' },
      { key: 'almacenId', field: 'almacenOrden.almacenId' },
    ];

    const query = this.almacenOrdenRepository
      .createQueryBuilder('almacenOrden')
      .leftJoinAndSelect('almacenOrden.almacen', 'almacen')
      .leftJoinAndSelect('almacenOrden.detalles', 'detalle')
      .leftJoinAndSelect('detalle.producto', 'producto')
      .leftJoinAndSelect('producto.unidadMedida', 'unidadMedida')
      .leftJoinAndSelect('producto.categoria', 'categoria')
      .leftJoinAndSelect('almacenOrden.usuario', 'solicitante')
      .leftJoinAndSelect('almacenOrden.usuarioAutoriza', 'autoriza')
      .select([
        'almacenOrden.id',
        'almacenOrden.folio',
        'almacenOrden.estatus',
        'almacenOrden.tipo',
        'almacenOrden.montoTotal',
        'almacenOrden.observaciones',
        'almacenOrden.fechaCreacion',
        'almacenOrden.fechaActualizacion',
        'almacen.id',
        'almacen.nombre',
        'detalle.id',
        'detalle.productoId',
        'detalle.cantidad',
        'detalle.costoUnitario',
        'producto.id',
        'producto.nombre',
        'producto.modelo',
        'unidadMedida.id',
        'unidadMedida.nombre',
        'categoria.id',
        'categoria.nombre',
        'solicitante.id',
        'solicitante.nombreUsuario',
        'autoriza.id',
        'autoriza.nombreUsuario',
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
          qb.where('almacenOrden.folio ILIKE :term', { term }).orWhere(
            'almacenOrden.observaciones ILIKE :term',
            { term },
          );
        }),
      );
    }

    const [orders, total] = await query
      .skip(skip)
      .take(registros)
      .orderBy('almacenOrden.id', 'DESC')
      .getManyAndCount();

    const result = await this.almacenOrdenRepository
      .createQueryBuilder('almacenOrden')
      .select(
        `COUNT(CASE WHEN almacenOrden.tipo = :entrada THEN 1 END)`,
        'inOrders',
      )
      .addSelect(
        `COUNT(CASE WHEN almacenOrden.tipo = :salida THEN 1 END)`,
        'outOrders',
      )
      .setParameters({
        entrada: AlmacenOrdenType.ENTRADA,
        salida: AlmacenOrdenType.SALIDA,
      })
      .getRawOne();

    const mappedOrders = orders.map((order) => this.mapToResponseDto(order));

    return {
      total,
      data: mappedOrders,
      ordenesEntrada: Number(result.inOrders),
      ordenesSalida: Number(result.outOrders),
      alertas: 0,
    };
  }

  async updateOrder(
    userId: number,
    id: number,
    request: UpdateAlmacenOrdenRequestDto,
  ): Promise<AlmacenOrdenResponseDto> {
    const { detalles, ...fields } = request;

    const result = await this.dataSource.transaction(async (manager) => {
      const order = await manager.findOne(AlmacenOrden, {
        select: this.selectOptions,
        where: {
          id: id,
        },
        relations: this.relations,
      });

      if (!order) {
        throw new NotFoundException(`No se encontro la orden con el id ${id}`);
      }
      if (order.estatus !== AlmacenOrdenStatus.PENDIENTE) {
        throw new BadRequestException(
          'Solo se pueden editar las ordenes en estado pendiente',
        );
      }

      //SI TIENE DETALLES EL REQUEST
      if (request.detalles) {
        //MAPA PARA ITERAR DE MANERA DIRECTA EN LOS DETALLES
        const currentDetailsMap = new Map(
          order.detalles.map((detail) => [detail.producto.id, detail]),
        );

        for (const item of request.detalles) {
          // EXISTE EL PRODUCTO EN EL REQUEST?
          const existingDetail = currentDetailsMap.get(item.productoId);

          // SI EXISTE, SOLO SE ACTUALIZAN LOS DETALLES CORRESPONDIENTES Y SE CALCULA SUBTOTAL NUEVO
          if (existingDetail) {
            existingDetail.cantidad = item.cantidad;
            existingDetail.costoUnitario = item.costoUnitario;
            existingDetail.subtotal = item.cantidad * item.costoUnitario;
            // SI NO, SE CREA UN NUEVO DETALLE Y SE HACE EL CALCULO DE SUBTOTAL
          } else {
            const newDetail = manager.create(AlmacenOrdenDetalle, {
              producto: {
                id: item.productoId,
              },
              cantidad: item.cantidad,
              costoUnitario: item.costoUnitario,
              subtotal: item.cantidad * item.costoUnitario,
              usuario: {
                id: userId,
              },
            });

            // SE ACTUALIZA DIRECTAMENTE LA PROPIEDAD DE DETALLES EXISTENTE
            order.detalles.push(newDetail);
          }
        }
      }

      // SE CALCULA EL NUEVO TOTAL DE LA ORDEN EN BASE A LOS DETALLES ACTUALIZADOS
      const newTotal = order.detalles.reduce((acc, detail) => {
        const cantidad = Number(detail.cantidad);
        const costoUnitario = Number(detail.costoUnitario);
        return acc + cantidad * costoUnitario;
      }, 0);

      // SOLO SE ACTUALIZAN DATOS DE CABECERA
      const updatedOrder = manager.merge(AlmacenOrden, order, {
        ...fields,
        ...(request.almacenId && {
          almacen: {
            id: request.almacenId,
          },
        }),
        montoTotal: newTotal,
        usuario: {
          id: userId,
        },
      });

      return await manager.save(AlmacenOrden, updatedOrder);
    });

    const savedOrder = await this.almacenOrdenRepository.findOneOrFail({
      select: this.selectOptions,
      where: {
        id: result.id,
      },
      relations: this.relations,
    });

    return this.mapToResponseDto(savedOrder);
  }

  async updateStatusOrder(
    userId: number,
    id: number,
    request: UpdateAlmacenOrdenStatusRequestDto,
  ): Promise<void> {
    await this.dataSource.transaction(async (manager) => {
      const order = await manager.findOne(AlmacenOrden, {
        select: this.selectOptions,
        where: {
          id: id,
        },
        relations: this.relations,
      });

      if (!order) {
        throw new NotFoundException(`No se encontro la orden con el id ${id}`);
      }

      if (order.estatus !== AlmacenOrdenStatus.PENDIENTE) {
        throw new BadRequestException(
          'Solo se pueden editar las ordenes en estado pendiente',
        );
      }

      if (request.estatus === AlmacenOrdenStatus.AUTORIZADA) {
        for (const item of order.detalles) {
          const dataStock: IUpdateStockInventario = {
            almacenId: order.almacen.id,
            productoId: item.producto.id,
            cantidad: item.cantidad,
            tipo: order.tipo === AlmacenOrdenType.ENTRADA ? 'SUMAR' : 'RESTAR',
            usuarioId: userId,
          };

          await this.inventarioService.updateStock(dataStock, manager);
        }
      }

      order.estatus = request.estatus;
      order.autorizaId = userId;

      return await manager.save(AlmacenOrden, order);
    });
  }

  private mapToResponseDto(order: AlmacenOrden): AlmacenOrdenResponseDto {
    const mappedOrder: AlmacenOrdenResponseDto = {
      id: order.id,
      folio: order.folio,
      estatus: order.estatus,
      tipo: order.tipo,
      montoTotal: order.montoTotal ?? null,
      fechaCreacion: order.fechaCreacion.toISOString(),
      fechaActualizacion: order.fechaActualizacion.toISOString(),
      observaciones: order.observaciones ?? null,
      almacen: {
        id: order.almacen.id,
        nombre: order.almacen.nombre,
      },
      solicitante: {
        id: order.usuario.id,
        nombreUsuario: order.usuario.nombreUsuario,
      },
      autoriza: order.usuarioAutoriza
        ? {
            id: order.usuarioAutoriza.id,
            nombreUsuario: order.usuarioAutoriza.nombreUsuario,
          }
        : null,
      productos: order.detalles.map((detalle) => ({
        id: detalle.producto.id,
        nombre: detalle.producto.nombre,
        unidadMedida: detalle.producto.unidadMedida.nombre,
        cantidad: detalle.cantidad,
        costoUnitario: detalle.costoUnitario ?? null,
        subtotal: detalle.costoUnitario
          ? Number(detalle.cantidad * detalle.costoUnitario)
          : null,
      })),
    };

    return mappedOrder;
  }
}
