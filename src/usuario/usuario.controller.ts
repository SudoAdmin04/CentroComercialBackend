import {
  Controller,
  Get,
  Post,
  Body,
  Put,
  Query,
  Patch,
  UploadedFile,
  UseInterceptors,
  ClassSerializerInterceptor,
  ParseIntPipe,
  Param,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import {
  ApiBadRequestResponse,
  ApiBody,
  ApiConsumes,
  ApiQuery,
} from '@nestjs/swagger';
import { UsuarioService } from './usuario.service';
import { CreateUsuarioDto } from './dto/request/create-usuario.dto';
import { UpdateUsuarioDto } from './dto/request/update-usuario.dto';
import { UpdatePassUsuarioDto } from './dto/request/update-pass-usuario.dto';
import { PaginacionDto } from '../common/dtos/paginacion.dto';
import { UploadsService } from '../uploads/uploads.service';
import { createMulterOptions } from '../uploads/config/multer.config';
import { CleanupFilesInterceptor } from 'src/interceptors/file.interceptor';
import { UpdatePerfilDto } from './dto/request/update-perfil.dto';
import { GetUser } from 'src/auth/decorators/get-user.decorator';
import type { ITokenPayload } from 'src/auth/interfaces/ITokenPayload.interface';
import { Roles } from 'src/roles/decorators/get-roles.decorator';
import { RolesEnum } from 'src/roles/enums/roles.enum';
import { RolesGuard } from 'src/roles/guards/roles.guard';
import {
  ApiCreateResponse,
  ApiGetListResponse,
  ApiGetOneResponse,
  ApiUpdateResponse,
  ApiUpdateStatusResponse,
} from 'src/common/decorators/modular-api-responses.decorator';
import { CommonDecorators } from 'src/common/decorators/common-decorators.decorator';
import { AuthGuard } from 'src/auth/guards/auth.guard';
import { GetUsuariosResponseDto } from './dto/response/get-usuarios-response.dto';
import {
  BaseResponseDto,
  TransformResponse,
} from 'src/common/dtos/base-responses.dto';
import { GetUsuariosPaginatedResponseDto } from './dto/response/get-usuarios-paginated-response.dto';
import { UpdateStatusRequestDto } from 'src/common/dtos/update-status-request.dto';
import { UpdateUsuarioPerfilResponseDto } from './dto/response/update-usuario-perfil.response.dto';
import { UpdatePerfilImagenDto } from './dto/request/update-perfil-imagen.dto';
import { DropdownFillerResponseDto } from 'src/common/dtos/dropdown-filler-response.dto';
import { number } from 'joi';
import { IBaseController } from 'src/common/interfaces/base-controller.interface';

@Roles(RolesEnum.ADMINGOD, RolesEnum.ADMINISTRADOR)
@CommonDecorators('Usuarios', AuthGuard, RolesGuard)
@Controller('usuarios')
export class UsuarioController implements IBaseController<
  CreateUsuarioDto,
  UpdateUsuarioDto,
  GetUsuariosResponseDto,
  GetUsuariosPaginatedResponseDto
> {
  constructor(
    private readonly usuarioService: UsuarioService,
    private readonly uploadsService: UploadsService,
  ) {}

  @Post()
  @UseInterceptors(
    CleanupFilesInterceptor,
    FileInterceptor('file', createMulterOptions('perfiles')),
    ClassSerializerInterceptor,
  )
  @ApiConsumes('multipart/form-data')
  @ApiCreateResponse(
    GetUsuariosResponseDto,
    'Para crear un usuario nuevo con su perfil',
  )
  async createUser(
    @Body() createUserDto: CreateUsuarioDto,
    @GetUser() user: ITokenPayload,
    @UploadedFile() file?: Express.Multer.File,
  ): Promise<GetUsuariosResponseDto> {
    let filename: string | undefined = undefined;

    const folder = 'perfiles';

    if (file) {
      filename = this.uploadsService.guardarImagen(file, 'perfiles');
    }
    const newUser = await this.usuarioService.createUser(
      createUserDto,
      folder,
      filename,
      user.sub,
    );

    return TransformResponse.fromEntity<GetUsuariosResponseDto>(
      GetUsuariosResponseDto,
      newUser,
    );
  }

  @Get('dropdown')
  @ApiGetListResponse(
    DropdownFillerResponseDto,
    'Para obtener listado para dropdowns',
  )
  @ApiQuery({
    name: 'rolId',
    type: Number,
    description: 'Id del rol para filtrar',
    required: false,
  })
  async findAllDropdown?(
    @Query('rolId') roleId: number,
  ): Promise<DropdownFillerResponseDto[]> {
    return await this.usuarioService.findAllDropdown(roleId);
  }

  @Get('paginacion')
  @ApiGetListResponse(
    GetUsuariosPaginatedResponseDto,
    'Para obtener listado de usuarios de manera paginada',
  )
  @ApiBadRequestResponse({
    description: 'Errores de validación en el Body',
    type: BaseResponseDto,
  })
  async findAllPaginated?(
    @Query() paginacionDto: PaginacionDto,
  ): Promise<GetUsuariosPaginatedResponseDto> {
    const { total, data } =
      await this.usuarioService.findAllPaginated(paginacionDto);

    return {
      total,
      data: TransformResponse.fromEntityArray<GetUsuariosResponseDto>(
        GetUsuariosResponseDto,
        data,
      ),
    };
  }

  @Get(':id')
  @ApiGetOneResponse(GetUsuariosResponseDto, 'Para buscar un usuario por ID')
  async findOneById(
    @Param('id', ParseIntPipe) id: number,
  ): Promise<GetUsuariosResponseDto> {
    const usuario = await this.usuarioService.findOneById(id);
    return TransformResponse.fromEntity<GetUsuariosResponseDto>(
      GetUsuariosResponseDto,
      usuario,
    );
  }

  @Put()
  @ApiUpdateResponse(
    GetUsuariosResponseDto,
    'Para actualizar los datos base de un usuario',
  )
  async updateUser(
    @Body() updateUsuarioDto: UpdateUsuarioDto,
    @GetUser('sub') sub: number,
  ): Promise<GetUsuariosResponseDto> {
    const usuario = await this.usuarioService.updateUser(sub, updateUsuarioDto);
    return TransformResponse.fromEntity<GetUsuariosResponseDto>(
      GetUsuariosResponseDto,
      usuario,
    );
  }

  @Patch(':id/activo')
  @ApiUpdateStatusResponse('Para activar/desactivar un usuario')
  async updateUserStatus(
    @Param('id', ParseIntPipe) id: number,
    @Body() request: UpdateStatusRequestDto,
  ): Promise<void> {
    return await this.usuarioService.updateUserStatus(+id, request);
  }

  @Patch('contrasena')
  @ApiUpdateStatusResponse('Para actualizar la contraseña de un usuario')
  async actualizarContrasena(
    @Body() updatePassUsuarioDto: UpdatePassUsuarioDto,
    @GetUser('sub') sub: number,
  ): Promise<void> {
    await this.usuarioService.updatePassword(sub, updatePassUsuarioDto);
  }

  @Patch('perfil')
  @ApiUpdateResponse(
    UpdateUsuarioPerfilResponseDto,
    'Para actualizar los datos de perfil de un usuario',
  )
  async actualizarPerfil(
    @Body() updatePerfilDto: UpdatePerfilDto,
    @GetUser('sub') sub: number,
  ): Promise<UpdateUsuarioPerfilResponseDto> {
    const perfil = await this.usuarioService.updateProfile(
      sub,
      updatePerfilDto,
    );

    return TransformResponse.fromEntity<UpdateUsuarioPerfilResponseDto>(
      UpdateUsuarioPerfilResponseDto,
      perfil,
    );
  }

  @Put('perfil/foto')
  @UseInterceptors(
    CleanupFilesInterceptor,
    FileInterceptor('file', createMulterOptions('perfiles')),
  )
  @ApiUpdateResponse(
    UpdateUsuarioPerfilResponseDto,
    'Para actualizar la foto de perfil de un usuario',
  )
  @ApiBody({
    description: 'Foto de perfil del usuario',
    type: UpdatePerfilImagenDto,
    required: true,
  })
  @ApiConsumes('multipart/form-data')
  async actualizarFoto(
    @GetUser('sub') sub: number,
    @UploadedFile() file: Express.Multer.File,
  ): Promise<UpdateUsuarioPerfilResponseDto> {
    const folder: string = 'perfiles';
    let profilePic;

    if (file) {
      profilePic = this.uploadsService.guardarImagen(file, 'perfiles');
    }
    const updatedImagen = await this.usuarioService.updateProfileImage(
      sub,
      folder,
      profilePic,
    );

    return TransformResponse.fromEntity<UpdateUsuarioPerfilResponseDto>(
      UpdateUsuarioPerfilResponseDto,
      updatedImagen,
    );
  }
}
