import {
  IsString,
  IsNotEmpty,
  minLength,
  MinLength,
  Matches,
  MaxLength,
} from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { IsEqualTo } from 'src/common/decorators/is-equal.decorator';

export class UpdatePassUsuarioDto {
  @ApiProperty({
    description: 'Nueva contraseña',
    example: '1234',
  })
  @MinLength(8, { message: 'La contraseña debe tener al menos 8 caracteres' })
  @MaxLength(12, { message: 'La contraseña debe tener menos de 12 caracteres' })
  @Matches(
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?])\S{8,}$/,
    {
      message:
        'La contraseña debe tener al menos 8 caracteres, una mayúscula, una minúscula, un número y un carácter especial',
    },
  )
  @IsString({ message: 'La contraseña debe ser un texto' })
  @IsNotEmpty({ message: 'La contraseña no puede estar vacía' })
  contrasena: string;

  @ApiProperty({
    description: 'Confirmar nueva contraseña',
    example: '1234',
  })
  @IsString({ message: 'La contraseña debe ser un texto' })
  @IsNotEmpty({ message: 'La contraseña no puede estar vacía' })
  @IsEqualTo('contrasena', {
    message: 'Las contraseñas no coinciden',
  })
  confirmarContrasena: string;
}
