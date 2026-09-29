import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import {
  Between,
  Brackets,
  FindOptionsRelations,
  FindOptionsSelect,
  Repository,
} from 'typeorm';
import { Contrato } from './entity/contrato.entity';
import { CreateContractRequestDto } from './dto/request/create-contrato.dto';
import { LocalService } from 'src/local/local.service';
import { EventEmitter2 } from '@nestjs/event-emitter';
import { NotificationEventDto } from 'src/common/dtos/notification-event.dto';
import { NotificationType } from 'src/notificaciones/enums/notification-types.enum';
import { NotificationEntities } from 'src/notificaciones/enums/notification-entities.enum';
import { getFormattedDates } from 'src/common/helpers/date/get-formatted-dates.dto';
import { LocalStatus } from 'src/local/enum/status-enum';
import { UpdateLocaleDto } from 'src/local/dto/request/update-locale.dto';
import { GetContractResponseDto } from './dto/response/get-contract-response.dto';
import { GetContractPagedRequest } from './dto/request/get-contrato-paged.dto';
import { filter } from 'rxjs';
import { IPaginatedResponse } from 'src/common/interfaces/paginated-response.interface';

@Injectable()
export class ContratoService {
  private readonly selectOptions: FindOptionsSelect<Contrato> = {
    id: true,
    folio: true,
    fechaInicio: true,
    fechaTermino: true,
    locatarios: {
      id: true,
      nombreUsuario: true,
      correo: true,
      telefono: true,
      rfc: true,
      perfil: {
        id: true,
        nombre: true,
        apellidoPaterno: true,
        apellidoMaterno: true,
      },
    },
    local: {
      id: true,
      nombre: true,
      estatus: true,
      plaza: {
        id: true,
        nombre: true,
        fechaInauguracion: true,
      },
    },
  };

  private readonly relations: FindOptionsRelations<Contrato> = {
    locatarios: {
      perfil: true,
    },
    local: {
      plaza: true,
    },
  };

  constructor(
    @InjectRepository(Contrato)
    private readonly contractRepository: Repository<Contrato>,

    private readonly localesService: LocalService,

    private readonly eventEmitter: EventEmitter2,
  ) {}

  async create(
    userId: number,
    isAdmin: boolean,
    createContratoDto: CreateContractRequestDto,
  ): Promise<Contrato> {
    const { locatariosIds, localId, ...data } = createContratoDto;
    const dates = getFormattedDates(data.fechaInicio, data.fechaTermino);

    const currentContract = await this.contractRepository.findOne({
      where: {
        activo: true,
        local: {
          id: localId,
        },
      },
    });

    if (currentContract) {
      throw new ConflictException(
        'Ya existe un contrato activo para este local.',
      );
    }

    const startYear = dates.startDate.getUTCFullYear();
    const endYear = dates.endDate.getUTCFullYear();

    const local = await this.localesService.findOneByIdFiltered(
      localId,
      userId,
      isAdmin,
    );

    const folio = `${local.codigo}-${startYear}-${endYear}`;

    const newContract = this.contractRepository.create({
      ...data,
      usuario: {
        id: userId,
      },
      folio: folio,
      local: {
        id: localId,
      },
      locatarios: locatariosIds.map((id) => ({ id })),
    });

    const contract = await this.contractRepository.save(newContract);

    const updateLocal: UpdateLocaleDto = {
      estatus: LocalStatus.OCUPADO,
    };

    await this.localesService.update(localId, userId, updateLocal);

    return contract;
  }

  async findAll(
    request: GetContractPagedRequest,
  ): Promise<IPaginatedResponse<Contrato>> {
    const { pagina = 1, registros = 10, buscar, ...filters } = request;

    const skip = (pagina - 1) * registros;

    const filterMap = [
      { key: 'localId', field: 'local.id' },
      { key: 'userId', field: 'locatario.id' },
    ];

    const query = this.contractRepository
      .createQueryBuilder('contrato')
      .leftJoinAndSelect('contrato.locatarios', 'locatario')
      .leftJoinAndSelect('locatario.perfil', 'perfil')
      .leftJoinAndSelect('contrato.local', 'local')
      .leftJoinAndSelect('local.plaza', 'plaza')
      .select([
        'contrato.id',
        'contrato.folio',
        'contrato.fechaInicio',
        'contrato.fechaTermino',
        'contrato.activo',
        'locatario.id',
        'locatario.nombreUsuario',
        'locatario.correo',
        'locatario.telefono',
        'locatario.rfc',
        'perfil.id',
        'perfil.nombre',
        'perfil.apellidoPaterno',
        'perfil.apellidoMaterno',
        'local.id',
        'local.nombre',
        'local.estatus',
        'plaza.id',
        'plaza.nombre',
        'plaza.fechaInauguracion',
      ]);

    filterMap.forEach(({ key, field }) => {
      const value = filters[key];

      if (value !== undefined && value !== null) {
        query.andWhere(`${field} = :${key}`, { [key]: value });
      }
    });

    if (filters.activo !== undefined && filters.activo !== null) {
      query.andWhere(`contrato.activo = :activo`, { activo: filters.activo });
    }

    if (buscar && buscar.trim() !== '') {
      const term = `%${buscar}%`;

      query.andWhere(
        new Brackets((qb) => {
          qb.where('contrato.folio ILIKE :term', { term })
            .orWhere('locatario.nombreUsuario ILIKE :term', { term })
            .orWhere('perfil.nombre ILIKE :term', { term })
            .orWhere('perfil.apellidoPaterno ILIKE :term', { term });
        }),
      );
    }

    const [contracts, total] = await query
      .skip(skip)
      .take(registros)
      .orderBy('contrato.id', 'DESC')
      .getManyAndCount();

    return { total, data: contracts };
  }

  async findExpiringContracts(): Promise<Contrato[]> {
    const today = new Date();
    const todayPlus3Months = new Date(today);

    todayPlus3Months.setMonth(todayPlus3Months.getMonth() + 3);

    const contracts = await this.contractRepository.find({
      select: this.selectOptions,
      where: {
        fechaTermino: Between(today, todayPlus3Months),
        notificadoExpiracion: false,
      },
      relations: this.relations,
    });

    await Promise.all(
      contracts.map(async (contract) => {
        const targetUsers = contract.locatarios.map(
          (locatario) => locatario.id,
        );

        const uniqueUsers = [...new Set(targetUsers)];

        if (!uniqueUsers.length) return;

        const notificationEvent: NotificationEventDto = {
          resourceId: contract.id,
          emitterUserId: 2,
          type: NotificationType.DOCUMENTO_POR_EXPIRAR,
          module: NotificationEntities.CONTRATOS,
          message: `Te informamos que el contrato con folio ${contract.folio} vencerá en 3 meses, comunícate con el adminstrador de la plaza para pasos posteriores.`,
          localId: contract.local.id,
          targetUsers: uniqueUsers,
        };

        this.eventEmitter.emit('contract.expiring-contract', notificationEvent);

        contract.notificadoExpiracion = true;
        await this.contractRepository.save(contract);
      }),
    );

    return contracts;
  }

  async revokeContract(contractId: number, userId: number) {
    const contract = await this.contractRepository.findOne({
      where: {
        id: contractId,
        activo: true,
      },
      relations: {
        usuario: true,
        local: true,
      },
    });

    if (!contract) {
      throw new NotFoundException('El contrato no existe o ya no esta activo');
    }

    contract.activo = false;
    contract.usuario.id = userId;

    const localId = contract.local.id;

    const updateLocal: UpdateLocaleDto = {
      estatus: LocalStatus.DISPONIBLE,
    };

    await this.contractRepository.save(contract);

    await this.localesService.update(localId, userId, updateLocal);
  }
}
