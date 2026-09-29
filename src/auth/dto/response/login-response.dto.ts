import { ApiProperty } from '@nestjs/swagger';
import { Expose, Type } from 'class-transformer';

export abstract class LoginPermisosDto {
  @ApiProperty({
    example: 19,
  })
  @Expose()
  id: number;

  @ApiProperty({
    example: true,
  })
  @Expose()
  activo: boolean;

  @ApiProperty({
    example: true,
  })
  @Expose()
  ver: boolean;

  @ApiProperty({
    example: true,
  })
  @Expose()
  crear: boolean;

  @ApiProperty({
    example: true,
  })
  @Expose()
  editar: boolean;

  @ApiProperty({
    example: true,
  })
  @Expose()
  eliminar: boolean;

  @ApiProperty({
    example: true,
  })
  @Expose()
  adjuntos: boolean;

  @ApiProperty({
    example: true,
  })
  @Expose()
  reportes: boolean;
}

export abstract class LoginPantallasDto {
  @ApiProperty({
    example: 1,
  })
  @Expose()
  id: number;

  @ApiProperty({
    example: true,
  })
  @Expose()
  activo: boolean;

  @ApiProperty({
    example: 'Dashboard',
  })
  @Expose()
  nombre: string;

  @ApiProperty({
    example: '/dashboard',
  })
  @Expose()
  ruta: string;

  @ApiProperty({
    example: 'i-heroicons-chart-bar-square',
  })
  @Expose()
  icono: string;

  @ApiProperty({
    example: 10,
  })
  @Expose()
  orden: number;

  @ApiProperty({
    example: null,
  })
  @Expose()
  subMenu: any;

  @ApiProperty({
    example: null,
  })
  @Expose()
  padre: any;

  @ApiProperty({
    type: () => LoginPermisosDto,
    isArray: true,
  })
  @Type(() => LoginPermisosDto)
  @Expose()
  permisos: LoginPermisosDto[];
}

export abstract class LoginResponseDto {
  @ApiProperty({
    example: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.',
    description: 'Token JWT para autenticación',
    required: true,
  })
  token: string;

  @ApiProperty({
    example: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.',
    description: 'Token de refresco',
    required: true,
  })
  refreshToken: string;

  @ApiProperty({
    description: 'Permisos a las diferentes pantallas del sistema',
    isArray: true,
    type: () => LoginPantallasDto,
  })
  @Type(() => LoginPantallasDto)
  @Expose()
  pantallas: LoginPantallasDto[];
}
