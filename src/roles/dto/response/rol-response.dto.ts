import { ApiProperty } from '@nestjs/swagger';
import { Expose } from 'class-transformer';

export class RolResponseDto {
  @ApiProperty({
    example: 1,
  })
  @Expose()
  id: number;

  @ApiProperty({
    example: 'Administrador',
  })
  @Expose()
  descripcion: string;

  @ApiProperty({
    example: true,
  })
  @Expose()
  activo: boolean;
}
