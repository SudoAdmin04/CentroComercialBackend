import { Exclude } from 'class-transformer';
import { CreatePermisoDto } from '../request/create-permiso.dto-request';

@Exclude()
export class CreatePermisoResponseDto extends CreatePermisoDto {}
