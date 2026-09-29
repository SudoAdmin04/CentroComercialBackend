import { PartialType } from '@nestjs/swagger';
import { CreateProductoRequestDto } from './create-producto.dto';

export class UpdateProductoRequestDto extends PartialType(
  CreateProductoRequestDto,
) {}
