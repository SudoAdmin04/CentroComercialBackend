import { IsArray, IsBoolean, IsNotEmpty, IsNumber, IsOptional, IsString, MinLength, ArrayMinSize } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CrearConversacionDto {
  @ApiProperty({
    description: 'IDs de los participantes a agregar (excluyendo al creador)',
    example: [2, 3],
  })
  @IsArray()
  @IsNumber({}, { each: true })
  @ArrayMinSize(1)
  participanteIds: number[];

  @ApiProperty({
    description: 'Indica si es un grupo',
    example: false,
    required: false,
  })
  @IsOptional()
  @IsBoolean()
  esGrupo?: boolean;

  @ApiProperty({
    description: 'Nombre del grupo (requerido si esGrupo es true)',
    example: 'Proyecto X',
    required: false,
  })
  @IsOptional()
  @IsString()
  @MinLength(1)
  nombre?: string;
}
