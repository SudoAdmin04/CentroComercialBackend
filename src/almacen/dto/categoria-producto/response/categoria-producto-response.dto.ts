import { ApiProperty } from '@nestjs/swagger';
import { Expose } from 'class-transformer';

export class CategoriaProductoResponseDto {
  @ApiProperty({
    example: 1,
  })
  @Expose()
  id: number;

  @ApiProperty({
    example: 'Productos de limpieza',
  })
  @Expose()
  nombre: string;

  @ApiProperty({
    example: 'true',
  })
  @Expose()
  activo: boolean;
}
