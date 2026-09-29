import {
  ApiProperty,
  ApiPropertyOptional,
  OmitType,
  PartialType,
} from '@nestjs/swagger';
import { CreateTicketDto } from './create-ticket-request.dto';
import { TicketStatus } from 'src/ticket/enum/ticket-status.enum';
import { IsEnum, IsNumber, IsOptional } from 'class-validator';

export class UpdateTicketDto extends PartialType(
  OmitType(CreateTicketDto, ['file']),
) {}
