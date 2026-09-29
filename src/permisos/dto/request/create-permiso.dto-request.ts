import { IsInt, IsNotEmpty, IsBoolean } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { Expose } from 'class-transformer';

export class CreatePermisoDto {
  @ApiProperty({ description: 'ID de pantalla', example: 1 })
  @IsInt({ message: 'El id de la pantalla debe ser un número entero' })
  @IsNotEmpty({ message: 'El id de la pantalla es requerido' })
  @Expose()
  pantallaId: number;

  @ApiProperty({ description: 'Accion boolean', example: true })
  @IsBoolean({ message: 'El permiso de ver debe ser un booleano' })
  @IsNotEmpty({ message: 'El permiso de ver es requerido' })
  @Expose()
  ver: boolean;

  @ApiProperty({ description: 'Accion boolean', example: true })
  @IsBoolean({ message: 'El permiso de crear debe ser un booleano' })
  @IsNotEmpty({ message: 'El permiso de crear es requerido' })
  @Expose()
  crear: boolean;

  @ApiProperty({ description: 'Accion boolean', example: true })
  @IsBoolean({ message: 'El permiso de editar debe ser un booleano' })
  @IsNotEmpty({ message: 'El permiso de editar es requerido' })
  @Expose()
  editar: boolean;

  @ApiProperty({ description: 'Accion boolean', example: true })
  @IsBoolean({ message: 'El permiso de eliminar debe ser un booleano' })
  @IsNotEmpty({ message: 'El permiso de eliminar es requerido' })
  @Expose()
  eliminar: boolean;

  @ApiProperty({ description: 'Accion boolean', example: true })
  @IsBoolean({ message: 'El permiso de adjuntos debe ser un booleano' })
  @IsNotEmpty({ message: 'El permiso de adjuntos es requerido' })
  @Expose()
  adjuntos: boolean;

  @ApiProperty({ description: 'Accion boolean', example: true })
  @IsBoolean({ message: 'El permiso de reportes debe ser un booleano' })
  @IsNotEmpty({ message: 'El permiso de reportes es requerido' })
  @Expose()
  reportes: boolean;
}
