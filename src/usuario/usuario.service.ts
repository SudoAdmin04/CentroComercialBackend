import {
  BadRequestException,
  Inject,
  Injectable,
  Logger,
  NotFoundException,
} from '@nestjs/common';
import { CreateUsuarioDto } from './dto/request/create-usuario.dto';
import { CreatePerfilDto } from './dto/request/create-perfil.dto';
import { UpdateUsuarioDto } from './dto/request/update-usuario.dto';
import { UpdatePassUsuarioDto } from './dto/request/update-pass-usuario.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Usuario, Perfil } from './entity';
import { Repository, Brackets } from 'typeorm';
import { PaginacionDto } from '../common/dtos/paginacion.dto';
import { deleteFiles } from 'src/common/helpers/os/delete-files';
import { generateSecurePassword } from 'src/common/helpers/crypto.helper';
import usuariosConfig from './config/usuarios.config';
import type { ConfigType } from '@nestjs/config';
import { UpdateStatusRequestDto } from 'src/common/dtos/update-status-request.dto';
import { DropdownFillerResponseDto } from 'src/common/dtos/dropdown-filler-response.dto';
import { IBaseService } from 'src/common/interfaces/base-service.interface';
import { IPaginatedResponse } from 'src/common/interfaces/paginated-response.interface';

@Injectable()
export class UsuarioService implements IBaseService<
  Usuario,
  CreateUsuarioDto,
  UpdateUsuarioDto
> {
  private readonly logger = new Logger(UsuarioService.name);
  private readonly PRIVATE_ROLES_ID = [1, 5];
  constructor(
    @Inject(usuariosConfig.KEY)
    private readonly config: ConfigType<typeof usuariosConfig>,

    @InjectRepository(Usuario)
    private readonly usuariosRepository: Repository<Usuario>,

    @InjectRepository(Perfil)
    private readonly perfilRepository: Repository<Perfil>,
  ) {}

  async createUser(
    createUsuarioDto: CreateUsuarioDto,
    folder?: string,
    filename?: string,
    userId?: number | undefined,
  ): Promise<Usuario> {
    if (folder && !this.config.allowedFolders.includes(folder)) {
      this.logger.warn(`⚠ La carpeta ${folder} no es valida`);
      throw new BadRequestException(`La carpeta ${folder} no es valida`);
    }

    const { perfil, ...data } = createUsuarioDto;

    data.contrasena = await generateSecurePassword(data.contrasena);

    const usuario = this.usuariosRepository.create({
      ...data,
      usuario: {
        id: userId,
      },
      rol: {
        id: data.rolId,
      },
      perfil: {
        ...perfil,
        foto: perfil && filename ? filename : undefined,
        usuario: {
          id: userId,
        },
      },
    });

    await this.usuariosRepository.save(usuario);

    const newUser = await this.usuariosRepository.findOneOrFail({
      where: {
        id: usuario.id,
      },
      relations: {
        rol: true,
        perfil: true,
      },
    });

    return newUser;
  }

  async findAllPaginated(
    paginacionDto: PaginacionDto,
  ): Promise<IPaginatedResponse<Usuario>> {
    const { registros = 10, pagina = 1, buscar } = paginacionDto;

    const skip = (pagina - 1) * registros;

    const query = this.usuariosRepository
      .createQueryBuilder('usuario')
      .leftJoinAndSelect('usuario.rol', 'rol')
      .leftJoinAndSelect('usuario.perfil', 'perfil')
      .select([
        'usuario.id',
        'usuario.nombreUsuario',
        'usuario.correo',
        'usuario.activo',
        'rol.id',
        'rol.descripcion',
        'perfil.id',
        'perfil.nombre',
        'perfil.apellidoPaterno',
        'perfil.apellidoMaterno',
        'perfil.genero',
        'perfil.fechaNacimiento',
        'perfil.foto',
      ])
      .where('rol.id != 1 AND rol.id != 5');

    if (buscar && buscar.trim() !== '') {
      const term = `%${buscar}%`;

      query.andWhere(
        new Brackets((qb) => {
          qb.where('usuario.nombreUsuario ILIKE :term', { term })
            .orWhere('usuario.correo ILIKE :term', { term })
            .orWhere('perfil.nombre ILIKE :term', { term })
            .orWhere('perfil.apellidoPaterno ILIKE :term', { term });
        }),
      );
    }

    const [users, total] = await query
      .skip(skip)
      .take(registros)
      .orderBy('usuario.id', 'ASC')
      .getManyAndCount();

    return { total, data: users };
  }

  async findAllDropdown(roleId?: number): Promise<DropdownFillerResponseDto[]> {
    if (roleId && this.PRIVATE_ROLES_ID.includes(roleId)) {
      return [];
    }

    const query = this.usuariosRepository
      .createQueryBuilder('usuario')
      .leftJoinAndSelect('usuario.rol', 'rol')
      .select(['usuario.id', 'usuario.nombreUsuario']);

    if (roleId) {
      query.where('rol.id = :roleId', { roleId });
    } else {
      query.where('rol.id NOT IN (:...privateRoles)', {
        privateRoles: this.PRIVATE_ROLES_ID,
      });
    }

    const users = await query.orderBy('usuario.id', 'ASC').getMany();

    const labels: DropdownFillerResponseDto[] = users.map((user) => ({
      id: user.id,
      label: user.nombreUsuario,
    }));

    return labels;
  }

  async findOneById(id: number): Promise<Usuario> {
    const usuario = await this.usuariosRepository.findOneOrFail({
      where: { id },
      relations: {
        rol: true,
        perfil: true,
      },
    });

    return usuario;
  }

  async findByUsername(username: string) {
    const user = await this.usuariosRepository.findOneOrFail({
      where: { nombreUsuario: username },
      select: {
        id: true,
        correo: true,
        nombreUsuario: true,
        contrasena: true,
        activo: true,
        rol: {
          id: true,
          descripcion: true,
        },
        contratos: {
          id: true,
          local: {
            id: true,
          },
        },
      },
      relations: {
        rol: true,
        contratos: {
          local: true,
        },
      },
    });
    return user;
  }

  async findByRole(roleId: number): Promise<number[]> {
    const users = await this.usuariosRepository.find({
      select: {
        id: true,
        nombreUsuario: true,
      },
      where: {
        rol: {
          id: roleId,
        },
      },
    });

    const usuariosId = users.map((usuario) => usuario.id);

    return usuariosId;
  }

  async findByEmail(email: string): Promise<Usuario> {
    return await this.usuariosRepository.findOneOrFail({
      where: { correo: email },
      select: {
        id: true,
        correo: true,
        nombreUsuario: true,
        contrasena: true,
        activo: true,
      },
    });
  }

  async updateUser(
    id: number,
    updateUsuarioDto: UpdateUsuarioDto,
  ): Promise<Usuario> {
    // Buscar si OTRO usuario ya tiene ese nombre
    if (updateUsuarioDto.nombreUsuario) {
      const usuarioDuplicado = await this.usuariosRepository.findOne({
        where: {
          nombreUsuario: updateUsuarioDto.nombreUsuario,
        },
      });

      if (usuarioDuplicado && usuarioDuplicado.id !== id) {
        throw new BadRequestException(
          `El usuario ${updateUsuarioDto.nombreUsuario} ya existe`,
        );
      }
    }

    await this.usuariosRepository.update(id, { ...updateUsuarioDto });

    const usuarioUpdated = await this.findOneById(id);

    return usuarioUpdated;
  }

  async updatePassword(
    id: number,
    UpdatePassUsuarioDto: UpdatePassUsuarioDto,
  ): Promise<void> {
    const { contrasena } = UpdatePassUsuarioDto;

    const hashedPassword = await generateSecurePassword(contrasena);

    await this.usuariosRepository.update(
      {
        id: id,
      },
      {
        contrasena: hashedPassword,
      },
    );

    return;
  }

  async updateUserStatus(
    id: number,
    request: UpdateStatusRequestDto,
  ): Promise<void> {
    const updatePassword = await this.usuariosRepository.update(
      {
        id: id,
      },
      {
        activo: request.activo,
      },
    );

    if (updatePassword.affected === 0) {
      throw new NotFoundException(`El usuario ${id} no existe`);
    }

    return;
  }

  async updateProfile(id: number, perfil: CreatePerfilDto): Promise<Perfil> {
    const existeUsuario = await this.usuariosRepository.findOne({
      where: { id },
      relations: {
        perfil: true,
      },
    });

    if (!existeUsuario) {
      throw new NotFoundException(`El usuario no existe`);
    }

    const saveProfile = this.perfilRepository.create({
      ...existeUsuario.perfil,
      ...perfil,
      usuario: {
        id,
      },
    });

    return await this.perfilRepository.save(saveProfile);
  }

  async updateProfileImage(
    userId: number,
    folder: string,
    filename: string,
  ): Promise<Perfil> {
    if (folder && !this.config.allowedFolders.includes(folder)) {
      this.logger.warn(`⚠ La carpeta ${folder} no es valida`);
      throw new BadRequestException(`La carpeta ${folder} no es valida`);
    }

    const perfil = await this.perfilRepository.findOne({
      where: { usuario: { id: userId } },
    });

    if (!perfil) {
      throw new NotFoundException(
        `No se encontró el perfil del usuario #${userId}`,
      );
    }

    const lastImage = perfil.foto;

    perfil.foto = filename;

    const updatedPerfil = await this.perfilRepository.save(perfil);

    if (folder && lastImage) {
      const deletedImage: boolean = await deleteFiles([lastImage], folder);
      if (!deletedImage) {
        this.logger.warn(`⚠ No se pudo eliminar la imagen anterior`);
        throw new BadRequestException(`No se pudo eliminar la imagen anterior`);
      }
    }

    return updatedPerfil;
  }
}
