import { ApiProperty } from '@nestjs/swagger';
import { Expose, Type } from 'class-transformer';

export class UsuarioRolResponseDto {
  @ApiProperty({
    example: 1,
  })
  @Expose()
  id: number;

  @ApiProperty({
    example: 'Admin',
  })
  @Expose()
  descripcion: string;
}

export class UsuarioPerfilResponseDto {
  @ApiProperty({
    example: 1,
  })
  @Expose()
  id: number;

  @ApiProperty({
    example: 'Juan',
  })
  @Expose()
  nombre: string;

  @ApiProperty({
    example: 'Perez',
  })
  @Expose()
  apellidoPaterno: string;

  @ApiProperty({
    example: 'Gomez',
  })
  @Expose()
  apellidoMaterno: string;

  @ApiProperty({
    example: 'M',
  })
  @Expose()
  genero: string;

  @ApiProperty({
    example: '1990-01-01',
  })
  @Expose()
  fechaNacimiento: string;

  @ApiProperty({
    example: 'imgs/perfil-juan.jpg',
  })
  @Expose()
  foto: string;
}

export class GetUsuariosResponseDto {
  @ApiProperty({
    example: 1,
  })
  @Expose()
  id: number;

  @ApiProperty({
    example: 'juan.perez',
  })
  @Expose()
  nombreUsuario: string;

  @ApiProperty({
    example: 'correo@test.com',
  })
  @Expose()
  correo: string;

  @ApiProperty({
    example: true,
  })
  @Expose()
  activo: boolean;

  @ApiProperty({
    type: () => UsuarioRolResponseDto,
  })
  @Type(() => UsuarioRolResponseDto)
  @Expose()
  rol: UsuarioRolResponseDto;

  @ApiProperty({
    type: () => UsuarioPerfilResponseDto,
  })
  @Type(() => UsuarioPerfilResponseDto)
  @Expose()
  perfil: UsuarioPerfilResponseDto;
}
