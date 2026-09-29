import { Expose } from 'class-transformer';
import { CreateAlmacenResponseDto } from './create-almacen.dto';

@Expose()
export class GetAlmacenResponseDto extends CreateAlmacenResponseDto {}
