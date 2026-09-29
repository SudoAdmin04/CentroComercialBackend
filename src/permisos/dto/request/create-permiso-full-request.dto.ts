import { Expose, Type } from 'class-transformer';
import { IsArray, IsBoolean, IsNotEmpty } from 'class-validator';
import { ApiProperty } from 'node_modules/@nestjs/swagger/dist/decorators';

export class PermisosPantallasRequestDto {
  @ApiProperty({ example: 1 })
  @IsNotEmpty()
  @Expose()
  pantallaId: number;

  @ApiProperty({ description: 'Permiso de ver', example: true })
  @IsBoolean()
  @Expose()
  ver: boolean;

  @ApiProperty({ description: 'Permiso de crear', example: true })
  @IsBoolean()
  @Expose()
  crear: boolean;

  @ApiProperty({ description: 'Permiso de editar', example: true })
  @IsBoolean()
  @Expose()
  editar: boolean;

  @ApiProperty({ description: 'Permiso de eliminar', example: true })
  @IsBoolean()
  @Expose()
  eliminar: boolean;

  @ApiProperty({ description: 'Permiso de adjuntos', example: true })
  @IsBoolean()
  @Expose()
  adjuntos: boolean;

  @ApiProperty({ description: 'Permiso de reportes', example: true })
  @IsBoolean()
  @Expose()
  reportes: boolean;
}

export class CreatePermisoFullRequestDto {
  @ApiProperty({
    type: () => PermisosPantallasRequestDto,
    isArray: true,
  })
  @Type(() => PermisosPantallasRequestDto)
  @IsArray()
  @IsNotEmpty()
  pantallas: PermisosPantallasRequestDto[];
}
