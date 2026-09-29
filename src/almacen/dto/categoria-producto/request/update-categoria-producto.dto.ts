import { PartialType } from '@nestjs/swagger';
import { CreateCategoriaProductoRequestDto } from './create-categoria-producto.dto';

export class UpdateCategoriaProductoRequestDto extends PartialType(
  CreateCategoriaProductoRequestDto,
) {}
