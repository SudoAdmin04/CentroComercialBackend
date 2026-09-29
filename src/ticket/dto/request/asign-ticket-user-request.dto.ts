import { ApiProperty } from '@nestjs/swagger';
import { IsNumber, IsOptional, IsUUID } from 'class-validator';

export class AsignTicketToUserRequestDto {
  @ApiProperty({
    example: 1,
    description: 'ID del usuario al que se asignara el Ticket',
  })
  @IsNumber()
  @IsOptional()
  usuarioId?: number | undefined;
}
