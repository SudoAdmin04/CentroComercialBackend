import { Expose } from 'class-transformer';
import { CreateUnidadMedidaResponseDto } from './create-unidad-medida.dto';

@Expose()
export class GetUnidadMedidaResponseDto extends CreateUnidadMedidaResponseDto {}
