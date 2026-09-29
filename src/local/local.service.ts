import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { CreateLocaleDto } from './dto/request/create-locale.dto';
import { UpdateLocaleDto } from './dto/request/update-locale.dto';
import { Local } from './entity/local.entity';
import { InjectRepository } from '@nestjs/typeorm';
import {
  Between,
  Brackets,
  FindOptionsRelations,
  FindOptionsSelect,
  FindOptionsWhere,
  ILike,
  In,
  Repository,
} from 'typeorm';
import { PaginacionDto } from 'src/common/dtos/paginacion.dto';
import { UploadFilesRequestDto } from './dto/request/upload-files-request.dto';
import { LocalAdjunto } from './entity/local-adjuntos.entity';
import {
  CONFIG_VIGENCIA_DOCUMENTOS,
  LocalFileType,
} from './enum/file-types-enum';
import { LocalPaginatedResponseDto } from './dto/response/locales-paginated-response.dto';
import { UpdateStatusRequestDto } from 'src/common/dtos/update-status-request.dto';
import { NotificationEventDto } from 'src/common/dtos/notification-event.dto';
import { NotificationType } from 'src/notificaciones/enums/notification-types.enum';
import { NotificationEntities } from 'src/notificaciones/enums/notification-entities.enum';
import { EventEmitter2 } from '@nestjs/event-emitter';
import { LocalStatus } from './enum/status-enum';
import { RolesEnum } from 'src/roles/enums/roles.enum';
import { DropdownFillerResponseDto } from 'src/common/dtos/dropdown-filler-response.dto';
import { Roles } from 'src/roles/decorators/get-roles.decorator';
import { IBaseService } from 'src/common/interfaces/base-service.interface';

@Injectable()
export class LocalService implements IBaseService<
  Local,
  CreateLocaleDto,
  UpdateLocaleDto
> {
  private readonly selectFields: FindOptionsSelect<Local> = {
    id: true,
    nombre: true,
    codigo: true,
    costo: true,
    superficie: true,
    observaciones: true,
    piso: true,
    amenidades: true,
    descripcion: true,
    estatus: true,
    activo: true,
    plaza: {
      id: true,
      nombre: true,
      fechaInauguracion: true,
    },
    contratos: {
      id: true,
      folio: true,
      fechaInicio: true,
      fechaTermino: true,
      activo: true,
      locatarios: {
        id: true,
        rfc: true,
        correo: true,
        telefono: true,
        perfil: {
          nombre: true,
          apellidoPaterno: true,
          apellidoMaterno: true,
        },
      },
    },
    localesAdjuntos: {
      ruta: true,
      tipoDocumento: true,
      fechaVencimiento: true,
    },
  };
  private readonly relations: FindOptionsRelations<Local> = {
    plaza: true,
    localesAdjuntos: true,
    contratos: {
      locatarios: {
        perfil: true,
      },
    },
  };

  constructor(
    @InjectRepository(Local)
    private readonly localRepository: Repository<Local>,

    @InjectRepository(LocalAdjunto)
    private readonly localesAdjuntosRepository: Repository<LocalAdjunto>,

    private readonly eventEmitter: EventEmitter2,
  ) {}

  async create(
    userId: number,
    createLocalDto: CreateLocaleDto,
  ): Promise<Local> {
    const newLocal = this.localRepository.create({
      ...createLocalDto,
      usuario: {
        id: userId,
      },
      plaza: {
        id: createLocalDto.plazaId,
      },
    });
    await this.localRepository.save(newLocal);

    const savedLocal = await this.localRepository.findOneOrFail({
      where: { id: newLocal.id },
      select: this.selectFields,
      relations: this.relations,
    });

    return savedLocal;
  }

  async findAllDropdownFiltered(
    userRole: string,
    localesId?: number[],
  ): Promise<DropdownFillerResponseDto[]> {
    const isLocatario =
      userRole.toLowerCase() === RolesEnum.LOCATARIO.toLowerCase();

    if (isLocatario && (!localesId || localesId.length === 0)) {
      return [];
    }

    const where: FindOptionsWhere<Local> = {
      activo: true,
    };

    if (isLocatario && localesId) {
      where.id = In(localesId);
    }

    const labels = await this.localRepository.find({
      select: {
        id: true,
        nombre: true,
      },
      where,
      order: {
        nombre: 'ASC',
      },
    });

    const response: DropdownFillerResponseDto[] = labels.map((label) => ({
      id: label.id,
      label: label.nombre,
    }));

    return response;
  }

  async findAllPaginatedFiltered(
    locales: number[],
    isAdmin: boolean,
    paginacionDto: PaginacionDto,
  ): Promise<LocalPaginatedResponseDto> {
    const localesId = locales;
    const { pagina = 1, registros = 10, buscar } = paginacionDto;
    const skip = (pagina - 1) * registros;

    const query = this.localRepository
      .createQueryBuilder('locales')
      .leftJoinAndSelect('locales.plaza', 'plaza')
      .leftJoinAndSelect(
        'locales.contratos',
        'contratos',
        'contratos.activo = true',
      )
      .leftJoinAndSelect('contratos.locatarios', 'locatarios')
      .leftJoinAndSelect('locatarios.perfil', 'perfil')
      .leftJoinAndSelect('locales.localesAdjuntos', 'localesAdjuntos')
      .select([
        'locales.id',
        'locales.nombre',
        'locales.codigo',
        'locales.costo',
        'locales.superficie',
        'locales.observaciones',
        'locales.piso',
        'locales.amenidades',
        'locales.descripcion',
        'locales.estatus',
        'locales.activo',
        'plaza.id',
        'plaza.nombre',
        'plaza.fechaInauguracion',
        'contratos.id',
        'contratos.folio',
        'contratos.fechaInicio',
        'contratos.fechaTermino',
        'contratos.activo',
        'locatarios.id',
        'locatarios.rfc',
        'locatarios.correo',
        'locatarios.telefono',
        'perfil.nombre',
        'perfil.apellidoPaterno',
        'perfil.apellidoMaterno',
        'localesAdjuntos.ruta',
        'localesAdjuntos.tipoDocumento',
        'localesAdjuntos.fechaVencimiento',
      ]);

    if (buscar && buscar.trim() !== '') {
      const term = `%${buscar}%`;

      query.andWhere(
        new Brackets((qb) => {
          qb.where('locales.nombre ILIKE :term', { term })
            .orWhere('locales.codigo ILIKE :term', { term })
            .orWhere('locales.descripcion ILIKE :term', { term })
            .orWhere('plaza.nombre ILIKE :term', { term });
        }),
      );
    }

    if (!isAdmin) {
      query.andWhere('locales.id IN (:...localesId)', { localesId });
    }

    const [allLocales, total] = await query
      .skip(skip)
      .take(registros)
      .orderBy('locales.id', 'DESC')
      .getManyAndCount();

    return {
      total,
      data: allLocales,
    };
  }

  async findOneByIdFiltered(
    id: number,
    userId: number,
    isAdmin: boolean,
  ): Promise<Local> {
    const query = this.localRepository
      .createQueryBuilder('locales')
      .leftJoinAndSelect('locales.plaza', 'plaza')
      .leftJoinAndSelect(
        'locales.contratos',
        'contratos',
        'contratos.activo = true',
      )
      .leftJoinAndSelect('contratos.locatarios', 'locatarios')
      .leftJoinAndSelect('locatarios.perfil', 'perfil')
      .leftJoinAndSelect('locales.localesAdjuntos', 'localesAdjuntos')
      .select([
        'locales.id',
        'locales.nombre',
        'locales.codigo',
        'locales.costo',
        'locales.superficie',
        'locales.piso',
        'locales.observaciones',
        'locales.amenidades',
        'locales.descripcion',
        'locales.estatus',
        'locales.activo',
        'plaza.id',
        'plaza.nombre',
        'plaza.fechaInauguracion',
        'contratos.id',
        'contratos.folio',
        'contratos.fechaInicio',
        'contratos.fechaTermino',
        'contratos.activo',
        'locatarios.id',
        'locatarios.rfc',
        'locatarios.correo',
        'locatarios.telefono',
        'perfil.nombre',
        'perfil.apellidoPaterno',
        'perfil.apellidoMaterno',
        'localesAdjuntos.ruta',
        'localesAdjuntos.tipoDocumento',
        'localesAdjuntos.fechaVencimiento',
      ])
      .where('locales.id = :id', { id });

    if (!isAdmin) {
      query.andWhere('locatarios.id = :userId', { userId });
    }

    const local = await query.getOneOrFail();

    return local;
  }

  async findMapData(): Promise<Local[]> {
    const locales = await this.localRepository.find({
      select: {
        id: true,
        nombre: true,
        estatus: true,
        codigo: true,
        piso: true,
        superficie: true,
      },
      order: {
        id: 'ASC',
      },
    });
    return locales;
  }

  async uploadFiles(
    filePath: string,
    uploadFileDto: UploadFilesRequestDto,
    userId: number,
  ): Promise<LocalAdjunto> {
    const documentConfig =
      CONFIG_VIGENCIA_DOCUMENTOS[uploadFileDto.tipoArchivo];

    const { localId, tipoArchivo } = uploadFileDto;

    if (documentConfig.esUnico) {
      const documentoExiste = await this.localesAdjuntosRepository.findOne({
        where: {
          tipoDocumento: tipoArchivo,
          activo: true,
          local: {
            id: localId,
          },
        },
        order: {
          fechaActualizacion: 'DESC',
        },
      });

      if (documentoExiste) {
        throw new ConflictException(
          `Este local ya tiene un archivo de tipo: ${tipoArchivo}.`,
        );
      }
    }

    let fechaVencimiento: Date | undefined = undefined;

    if (!documentConfig.esUnico && documentConfig.mesesPeriodicidad) {
      fechaVencimiento = new Date();

      const documentoAnterior = await this.localesAdjuntosRepository.findOne({
        where: {
          tipoDocumento: tipoArchivo,
          activo: true,
          local: {
            id: localId,
          },
        },
        order: {
          fechaActualizacion: 'DESC',
        },
      });

      if (documentoAnterior) {
        const fechaAnterior = new Date(documentoAnterior.fechaCreacion);

        const mismoMes =
          fechaVencimiento.getMonth() === fechaAnterior.getMonth();
        const mismoAnio =
          fechaVencimiento.getFullYear() === fechaAnterior.getFullYear();

        if (mismoAnio && mismoMes) {
          const nombreMes = fechaVencimiento.toLocaleString('es-ES', {
            month: 'long',
          });
          throw new ConflictException(
            `Este local ya tiene un archivo de tipo: ${tipoArchivo} del mes de ${nombreMes}.`,
          );
        }
      }
    }

    if (documentConfig.mesesPeriodicidad && fechaVencimiento) {
      fechaVencimiento.setMonth(
        fechaVencimiento.getMonth() + documentConfig.mesesPeriodicidad,
      );
    }

    const nuevoDocumento = await this.localesAdjuntosRepository.create({
      tipoDocumento: tipoArchivo,
      local: {
        id: localId,
      },
      fechaVencimiento: fechaVencimiento,
      ruta: filePath,
      usuario: {
        id: userId,
      },
    });

    const savedDocumento =
      await this.localesAdjuntosRepository.save(nuevoDocumento);

    return savedDocumento;
  }

  async findExpiringDocuments(): Promise<LocalAdjunto[]> {
    const today = new Date();

    const todayPlus30Days = new Date(today);
    todayPlus30Days.setDate(todayPlus30Days.getDate() + 30);

    const expiringDocuments = await this.localesAdjuntosRepository.find({
      select: {
        id: true,
        tipoDocumento: true,
        fechaCreacion: true,
        fechaVencimiento: true,
        local: {
          id: true,
          contratos: {
            id: true,
            locatarios: {
              id: true,
            },
          },
        },
      },
      where: {
        fechaVencimiento: Between(today, todayPlus30Days),
        notificadoExpiracion: false,
        activo: true,
        local: {
          contratos: {
            activo: true,
          },
        },
      },
      relations: {
        local: {
          contratos: {
            locatarios: true,
          },
        },
      },
    });

    const modifiedDocuments: LocalAdjunto[] = [];

    if (!expiringDocuments.length) return expiringDocuments;

    for (const document of expiringDocuments) {
      const targetUsers = document.local.contratos.flatMap((c) =>
        c.locatarios.map((l) => l.id),
      );

      const uniqueUsers = [...new Set(targetUsers)];

      if (!uniqueUsers.length) continue;

      const notificationEvent: NotificationEventDto = {
        resourceId: document.id,
        emitterUserId: 2,
        type: NotificationType.DOCUMENTO_POR_EXPIRAR,
        module: NotificationEntities.LOCALES,
        message: `Te informamos que tu documento ${LocalFileType[document.tipoDocumento]} está por expirar, te invitamos a revisar el detalle para mantenerlo al corriente.`,
        targetUsers: targetUsers,
        localId: document.local.id,
      };

      this.eventEmitter.emit('local.expiring-document', notificationEvent);

      document.notificadoExpiracion = true;
      modifiedDocuments.push(document);
    }

    await this.localesAdjuntosRepository.save(modifiedDocuments);

    return expiringDocuments;
  }

  async update(
    id: number,
    userId: number,
    updateLocaleDto: UpdateLocaleDto,
  ): Promise<Local> {
    const local = await this.localRepository.findOne({
      select: this.selectFields,
      where: {
        id: id,
      },
      relations: this.relations,
    });

    if (!local) {
      throw new NotFoundException(`No se encontró el local con id: ${id}`);
    }

    const hasActiveContract = local.contratos.some((c) => c.activo);

    if (hasActiveContract) {
      if (
        updateLocaleDto.estatus !== LocalStatus.MANTENIMIENTO &&
        local.estatus === LocalStatus.OCUPADO
      ) {
        throw new ConflictException(
          `El estatus del local no puede ser modificado porque tiene un contrato activo.`,
        );
      }
    }

    const updatedLocal = {
      ...local,
      ...updateLocaleDto,
      usuario: {
        id: userId,
      },
    };

    return await this.localRepository.save(updatedLocal);
  }

  async updateStatus(
    userId: number,
    id: number,
    request: UpdateStatusRequestDto,
  ): Promise<void> {
    const updatedLocal = await this.localRepository.update(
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

    if (updatedLocal.affected === 0) {
      throw new NotFoundException(`No se encontró el local con id: ${id}`);
    }
  }
}
