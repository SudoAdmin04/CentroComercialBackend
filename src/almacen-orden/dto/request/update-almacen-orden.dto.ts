import { PartialType } from '@nestjs/swagger';
import { CreateAlmacenOrdenRequestDto } from './create-almacen-orden.dto';

export class UpdateAlmacenOrdenRequestDto extends PartialType(
  CreateAlmacenOrdenRequestDto,
) {}
