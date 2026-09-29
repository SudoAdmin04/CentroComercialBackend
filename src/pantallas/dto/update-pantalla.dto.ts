import { PartialType } from '@nestjs/mapped-types';
import { CreatePantallaDto } from './create-pantalla.dto';
import { IsNumber, IsString, IsPositive, IsOptional } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class UpdatePantallaDto extends PartialType(CreatePantallaDto) {
  @ApiProperty({
    description: 'Nombre de pantalla',
    example: 'Ejemplo',
  })
  @IsString()
  @IsOptional()
  readonly nombre?: string;
  @ApiProperty({
    description: 'Ruta de pantalla',
    example: '/ejemplo',
  })
  @IsString()
  @IsOptional()
  readonly ruta?: string;
  @ApiProperty({
    description: 'Icono de pantalla',
    example: 'mdi-ejemplo',
  })
  @IsString()
  @IsOptional()
  readonly icono?: string;
  @ApiProperty({
    description: 'Orden de Pantalla',
    example: 3,
  })
  @IsNumber()
  @IsPositive()
  @IsOptional()
  readonly orden?: number;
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
