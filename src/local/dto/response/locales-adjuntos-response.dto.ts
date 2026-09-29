import { ApiProperty } from '@nestjs/swagger';
import { Expose } from 'class-transformer';

export class LocalAdjuntosResponseDto {
  @ApiProperty({
    example: 1,
  })
  @Expose()
  id: number;

  @ApiProperty({
    example: 'ruta',
  })
  @Expose()
  ruta: string;

  @ApiProperty({
    example: 'INE',
  })
  @Expose()
  tipoDocumento: string;

  @ApiProperty({
    example: '1990-01-01',
  })
  @Expose()
  fechaVencimiento: string;
}
