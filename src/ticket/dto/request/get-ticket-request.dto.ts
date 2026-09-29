import { PaginacionDto } from 'src/common/dtos/paginacion.dto';
import { IsBoolean, IsEnum, IsNumber, IsOptional } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { TicketCategories } from 'src/ticket/enum/ticket-categories.enum';
import { TicketPriority } from 'src/ticket/enum/ticket-prioritys.enum';
import { TicketStatus } from 'src/ticket/enum/ticket-status.enum';
import { Transform } from 'class-transformer';

export class GetTicketDto extends PaginacionDto {
  @ApiProperty({
    example: TicketCategories.INSTALACION,
    enum: TicketCategories,
    required: false,
    default: null,
  })
  @IsOptional()
  @IsEnum(TicketCategories)
  categoria?: TicketCategories;

  @ApiProperty({
    example: TicketPriority.ALTA,
    enum: TicketPriority,
    required: false,
    default: null,
  })
  @IsOptional()
  @IsEnum(TicketPriority)
  prioridad?: TicketPriority;

  @ApiProperty({
    example: TicketStatus.ABIERTO,
    enum: TicketStatus,
    required: false,
    default: null,
  })
  @IsOptional()
  @IsEnum(TicketStatus)
  estatus?: TicketStatus;

  @ApiPropertyOptional({
    example: 1,
    description: 'Id del local a filtrar',
    required: false,
    default: null,
  })
  @Transform(({ value }) => Number(value))
  @IsOptional()
  @IsNumber()
  localId: number;

  @ApiProperty({
    example: 1,
    description: 'Id del usuario asignado a filtrar',
    required: false,
    default: null,
  })
  @IsOptional()
  @IsNumber()
  @Transform(({ value }) => Number(value))
  usuarioAsignado: number;

  @ApiProperty({
    example: true,
    required: false,
    type: Boolean,
    description:
      'true = solo los que no han sido asignados a un usuario, enviar null para mostrar no asignados y asignados',
    default: false,
  })
  @Transform(({ value }) => {
    if (value === 'true' || value === true) return true;
    if (value === 'false' || value === false) return false;
    return null;
  })
  @IsBoolean()
  @IsOptional()
  sinAsignar?: boolean;
}
