import { PartialType } from '@nestjs/swagger';
import { CreateUnidadMedidaRequestDto } from './create-unidad-medida.dto';

export class UpdateUnidadMedidaRequestDto extends PartialType(
  CreateUnidadMedidaRequestDto,
) {}
