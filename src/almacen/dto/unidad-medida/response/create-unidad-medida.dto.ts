import { ApiProperty } from '@nestjs/swagger';
import { Expose } from 'class-transformer';

export class CreateUnidadMedidaResponseDto {
  @ApiProperty({
    example: 1,
  })
  @Expose()
  id: number;

  @ApiProperty({
    example: 'Litros',
  })
  @Expose()
  nombre: string;

  @ApiProperty({
    example: 'L',
  })
  @Expose()
  siglas: string;

  @ApiProperty({
    example: true,
  })
  @Expose()
  activo: boolean;
}
