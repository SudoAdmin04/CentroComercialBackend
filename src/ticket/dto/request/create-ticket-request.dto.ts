import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Transform } from 'class-transformer';
import {
  IsEnum,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsString,
} from 'class-validator';
import { TicketCategories } from 'src/ticket/enum/ticket-categories.enum';
import { TicketPriority } from 'src/ticket/enum/ticket-prioritys.enum';
export class CreateTicketDto {
  @ApiProperty({
    example: 'Limpieza de ventanales',
    description: 'Titulo del ticket',
  })
  @IsString()
  @IsNotEmpty()
  titulo: string;

  @ApiPropertyOptional({
    example: 'Limpieza de ventanales',
    description: 'Descripcion del ticket',
  })
  @IsOptional()
  @IsString()
  descripcion?: string;

  @ApiProperty({
    example: TicketCategories.LIMPIEZA,
    enum: TicketCategories,
    description: 'Categoría del ticket',
    required: true,
  })
  @IsEnum(TicketCategories, {
    message: `La categoría debe ser una de las siguientes: ${Object.values(
      TicketCategories,
    ).join(', ')}`,
  })
  categoria: TicketCategories;

  @ApiProperty({
    example: 1,
    description: 'Id del local',
    required: true,
  })
  @IsOptional()
  @Transform(({ value }) => Number(value))
  @IsNumber()
  localId?: number;

  @ApiProperty({
    example: TicketPriority.ALTA,
    description: 'Prioridad del ticket',
    enum: TicketPriority,
    default: TicketPriority.BAJA,
  })
  @IsEnum(TicketPriority, {
    message: `La prioridad debe ser una de las siguientes: ${Object.values(
      TicketPriority,
    ).join(', ')}`,
  })
  prioridad: TicketPriority;

  @ApiPropertyOptional({
    example: 'Limpieza de ventanales',
    description: 'Detalles adicionales del ticket',
  })
  @IsString()
  @IsOptional()
  detalles?: string;

  @ApiPropertyOptional({
    type: 'string',
    name: 'file',
    format: 'binary',
    description: 'Foto adjunto para el ticket, permite máximo 3 archivos.',
    isArray: true,
  })
  @IsOptional()
  file?: any[];
}
