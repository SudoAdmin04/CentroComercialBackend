import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString } from 'class-validator';

export class CreateCategoriaProductoRequestDto {
  @ApiProperty({
    example: 'Productos de limpieza',
  })
  @IsString()
  @IsNotEmpty()
  nombre: string;
}
