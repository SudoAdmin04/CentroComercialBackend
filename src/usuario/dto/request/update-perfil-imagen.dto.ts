import { ApiProperty } from '@nestjs/swagger';
import { IsOptional } from 'class-validator';

export class UpdatePerfilImagenDto {
  @ApiProperty({
    type: 'string',
    name: 'file',
    format: 'binary',
    description: 'Foto de perfil',
  })
  @IsOptional()
  file: any;
}
