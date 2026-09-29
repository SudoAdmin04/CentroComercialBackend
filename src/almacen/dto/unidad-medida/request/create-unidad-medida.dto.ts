import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString } from 'class-validator';

export class CreateUnidadMedidaRequestDto {
  @ApiProperty({
    example: 'Litros',
  })
  @IsNotEmpty()
  @IsString()
  nombre: string;

  @ApiProperty({
    example: 'L',
  })
  @IsNotEmpty()
  @IsString()
  siglas: string;
}
