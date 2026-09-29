import { PartialType } from '@nestjs/swagger';
import { CreateAlmacenRequestDto } from './create-almacen.dto';

export class UpdateAlmacenRequestDto extends PartialType(
  CreateAlmacenRequestDto,
) {}
