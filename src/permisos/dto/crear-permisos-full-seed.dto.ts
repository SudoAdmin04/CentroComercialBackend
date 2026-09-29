import { ApiProperty } from '@nestjs/swagger';
import { IsArray, IsNumber, ValidateNested } from 'class-validator';
import { Type } from 'class-transformer';
import { PermisosPantallasRequestDto } from './request/create-permiso-full-request.dto';

export class CrearPermisoFullDto {
  @ApiProperty({ description: 'ID del usuario', example: 10 })
  @IsNumber()
  usuarioId: number;

  @ApiProperty({ description: 'ID del rol', example: 2 })
  @IsNumber()
  rolId: number;

  @ApiProperty({
    description: 'Listado de pantallas con sus respectivos accesos',
    type: [PermisosPantallasRequestDto],
  })
  @IsArray()
  @ValidateNested() // Valida los objetos de adentro
  @Type(() => PermisosPantallasRequestDto)
  pantallas: PermisosPantallasRequestDto[];
}
