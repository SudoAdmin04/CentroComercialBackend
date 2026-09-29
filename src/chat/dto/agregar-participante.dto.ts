import { IsNumber, IsNotEmpty } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class AgregarParticipanteDto {
  @ApiProperty({
    description: 'ID del usuario a agregar',
    example: 2,
  })
  @IsNumber()
  @IsNotEmpty()
  usuarioId: number;
}
