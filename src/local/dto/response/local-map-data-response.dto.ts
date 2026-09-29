import { ApiProperty } from '@nestjs/swagger';
import { Expose } from 'class-transformer';
import { LocalStatus } from 'src/local/enum/status-enum';

export class LocalMapDataResponseDto {
  @ApiProperty({
    example: 1,
  })
  @Expose()
  id: number;

  @ApiProperty({
    example: 'Local 1',
  })
  @Expose()
  nombre: number;

  @ApiProperty({
    example: LocalStatus.OCUPADO,
    enum: LocalStatus,
  })
  @Expose()
  estatus: LocalStatus;

  @ApiProperty({
    example: '201-A',
  })
  @Expose()
  codigo: string;

  @ApiProperty({
    example: '220.5',
  })
  @Expose()
  superficie: string;

  @ApiProperty({
    example: '1',
  })
  @Expose()
  piso: number;
}
