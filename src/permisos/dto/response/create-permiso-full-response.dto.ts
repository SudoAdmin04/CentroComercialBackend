import { ApiProperty } from '@nestjs/swagger';
import { Exclude, Expose, Type } from 'class-transformer';
import { PermisosPantallasRequestDto } from '../request/create-permiso-full-request.dto';

@Exclude()
export class CreatePermisoFullResponseDto {
  @ApiProperty({
    example: 1,
  })
  @Expose()
  rolId: number;

  @ApiProperty({
    type: () => [PermisosPantallasRequestDto],
  })
  @Type(() => PermisosPantallasRequestDto)
  @Expose()
  pantallas: PermisosPantallasRequestDto[];
}
