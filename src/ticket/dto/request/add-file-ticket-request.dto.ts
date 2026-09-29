import { ApiProperty } from '@nestjs/swagger';
import { IsOptional } from 'class-validator';

export class AddFileTicketRequestDto {
  @ApiProperty({
    name: 'file',
    description: 'Archivos adjuntos, se permiten hasta 3.',
    type: 'string',
    format: 'binary',
    isArray: true,
  })
  @IsOptional()
  file: any[];
}
