import {
  Injectable,
  Logger,
  HttpException,
  InternalServerErrorException,
  ConflictException,
  NotFoundException,
} from '@nestjs/common';
import { CreateRoleDto } from './dto/create-role.dto';
import { UpdateRoleDto } from './dto/update-role.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Rol } from './entities/role.entity';
import { ILike, In, Not, Repository } from 'typeorm';
import { PaginacionDto } from '../common/dtos/paginacion.dto';
import { RolPaginatedResponseDto } from './dto/response/rol-paginated-response.dto';
import { UpdateStatusRequestDto } from 'src/common/dtos/update-status-request.dto';

@Injectable()
export class RolesService {
  constructor(
    @InjectRepository(Rol)
    private readonly rolesRepository: Repository<Rol>,
  ) {}

  async crear(createRoleDto: CreateRoleDto, userId?: number): Promise<Rol> {
    const rol = this.rolesRepository.create({
      ...createRoleDto,
      usuario: {
        id: userId ? userId : undefined,
      },
    });

    await this.rolesRepository.save(rol);

    const savedRol = await this.rolesRepository.findOneOrFail({
      where: { id: rol.id },
    });

    return savedRol;
  }

  async buscar(): Promise<Rol[]> {
    const roles = await this.rolesRepository.find({
      where: {
        id: Not(In([1, 5])),
      },
    });

    return roles;
  }

  async paginado(
    paginacionDto: PaginacionDto,
  ): Promise<RolPaginatedResponseDto> {
    const { registros = 10, pagina = 1, buscar } = paginacionDto;
    const where: any = {};

    if (buscar) {
      where.descripcion = ILike(`%${buscar}%`);
    }

    const data = await this.rolesRepository.find({
      take: registros,
      skip: (pagina - 1) * registros,
      where,
      order: {
        id: 'DESC',
      },
    });

    const total = await this.rolesRepository.count({ where });
    return { total, data };
  }

  async actualizar(id: number, updateRoleDto: UpdateRoleDto): Promise<Rol> {
    await this.rolesRepository.update(
      {
        id: id,
      },
      {
        ...updateRoleDto,
      },
    );

    const rol = await this.rolesRepository.findOneOrFail({ where: { id } });

    return rol;
  }

  async actualizarActivo(
    id: number,
    userId: number,
    request: UpdateStatusRequestDto,
  ): Promise<void> {
    await this.rolesRepository.update(
      { id: id },
      {
        activo: request.activo,
        usuario: {
          id: userId,
        },
      },
    );
  }
}
