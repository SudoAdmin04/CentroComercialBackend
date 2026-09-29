import { ApiProperty } from '@nestjs/swagger';
import { Exclude, Expose } from 'class-transformer';

@Exclude()
export class CreateContractResponseDto {
  @ApiProperty({
    example: 1,
  })
  @Expose()
  id: number;

  @ApiProperty({
    example: '101-C-2023-2026',
  })
  @Expose()
  folio: string;

  @ApiProperty({
    example: '2023-01-01',
  })
  @Expose()
  fechaInicio: Date;

  @ApiProperty({
    example: '2026-01-01',
  })
  @Expose()
  fechaTermino: Date;
}
