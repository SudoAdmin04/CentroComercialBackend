import { ApiProperty } from '@nestjs/swagger';
import { IsEnum, IsNotEmpty, IsNumber, IsOptional } from 'class-validator';
import { LocalFileType } from 'src/local/enum/file-types-enum';

export class UploadFilesRequestDto {
  @ApiProperty({
    example: 1,
    description: 'ID del local para identificar el archivo',
    required: true,
  })
  @IsNumber()
  @IsNotEmpty()
  localId: number;

  @ApiProperty({
    example: LocalFileType.INE,
    description: 'Tipo',
    required: true,
    enum: LocalFileType,
  })
  @IsEnum(LocalFileType, { message: 'Tipo de archivo no válido' })
  tipoArchivo: LocalFileType;

  @ApiProperty({
    type: 'string',
    name: 'file',
    format: 'binary',
    description: 'Foto de perfil',
    required: true,
  })
  @IsOptional()
  file: any;
}
