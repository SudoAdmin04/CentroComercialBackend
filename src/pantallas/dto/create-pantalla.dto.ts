import {
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsPositive,
  IsString,
} from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreatePantallaDto {
  @ApiProperty({
    description: 'Nombre de pantalla',
    example: 'Ejemplo',
  })
  @IsString()
  @IsNotEmpty()
  readonly nombre: string;

  @ApiProperty({
    description: 'Ruta de pantalla',
    example: '/ejemplo',
  })
  @IsString()
  @IsNotEmpty()
  readonly ruta: string;

  @ApiProperty({
    description: 'Icono de pantalla',
    example: 'mdi-ejemplo',
  })
  @IsString()
  @IsNotEmpty()
  readonly icono: string;

  @ApiProperty({
    description: 'Orden de Pantalla',
    example: 3,
  })
  @IsNumber()
  @IsNotEmpty()
  @IsPositive()
  readonly orden: number;

  @ApiPropertyOptional({
    description: 'ID de la pantalla padre',
    example: 1,
  })
  @IsNumber()
  @IsPositive()
  @IsOptional()
  readonly padreId?: number;

  @ApiPropertyOptional({
    description: 'Nombre de pantalla sub menu si tiene padre',
  })
  @IsString()
  @IsOptional()
  readonly subMenu?: string;
}
