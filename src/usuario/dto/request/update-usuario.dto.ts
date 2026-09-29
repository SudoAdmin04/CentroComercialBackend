import {
  IsString,
  IsOptional,
  IsEmail,
  IsNumber,
  ValidateNested,
} from 'class-validator';
import { ApiPropertyOptional } from '@nestjs/swagger';

export class UpdateUsuarioDto {
  @ApiPropertyOptional({
    description: 'Nuevo nombre de usuario único',
    example: 'usuario_admin_editado',
  })
  @IsString()
  @IsOptional()
  nombreUsuario?: string;

  @ApiPropertyOptional({
    description: 'Nuevo correo electrónico',
    example: 'admin_editado@correo.com',
  })
  @IsEmail()
  @IsOptional()
  correo?: string;

  @ApiPropertyOptional({
    description: 'Nuevo ID del rol asignado',
    example: 2,
  })
  @IsNumber()
  @IsOptional()
  rolId?: number;
}
