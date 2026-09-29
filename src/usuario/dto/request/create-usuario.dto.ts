import {
  IsEmail,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsString,
  ValidateNested,
} from 'class-validator';
import { plainToInstance, Transform, Type } from 'class-transformer';
import { CreatePerfilDto } from './create-perfil.dto';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateUsuarioDto {
  @ApiProperty({
    description: 'Nombre de usuario único para la cuenta',
    example: 'usuario_admin',
  })
  @IsString()
  @IsNotEmpty()
  nombreUsuario: string;

  @ApiProperty({
    description: 'Correo electrónico único del usuario',
    example: 'admin@correo.com',
  })
  @IsEmail()
  @IsNotEmpty()
  correo: string;

  @ApiPropertyOptional({
    example: 'LERO030203S82',
    description:
      'RFC del usuario si es que es locatario o empleado de la plaza',
  })
  @IsString()
  @IsOptional()
  rfc?: string;

  @ApiPropertyOptional({
    example: '8128988291',
    description: 'Teléfono del usuario',
  })
  @IsString()
  @IsOptional()
  telefono?: string;

  @ApiProperty({
    description: 'Contraseña de la cuenta (será encriptada)',
    example: 'ClaveSegura123',
  })
  @IsString()
  @IsNotEmpty()
  contrasena: string;

  @ApiProperty({
    description: 'ID del rol asignado al usuario',
    example: 1,
  })
  @IsNumber()
  @IsNotEmpty()
  @Transform(({ value }) => parseInt(value, 10))
  rolId: number;

  @ApiPropertyOptional({
    type: 'string',
    name: 'file',
    format: 'binary',
    description: 'Foto de perfil',
  })
  @IsOptional()
  file?: any;

  @ApiPropertyOptional({
    description: 'Datos del perfil asociados al usuario',
    type: CreatePerfilDto,
  })
  @IsOptional()
  @Transform(({ value }) => {
    let parsedValue = value;
    if (typeof value === 'string') {
      try {
        parsedValue = JSON.parse(value);
      } catch (e) {
        return value;
      }
    }
    return plainToInstance(CreatePerfilDto, parsedValue);
  })
  @ValidateNested()
  @Type(() => CreatePerfilDto)
  perfil?: CreatePerfilDto;
}
