import { ApiProperty } from '@nestjs/swagger';
import { Exclude, Expose, Transform, Type } from 'class-transformer';
import { LocalFileType } from 'src/local/enum/file-types-enum';

export class LocalBaseFields {
  @ApiProperty({
    description: 'Id del local',
    example: 1,
  })
  @Expose()
  id: number;

  @ApiProperty({
    description: 'Nombre del local',
    example: 'Local 1',
  })
  @Expose()
  nombre: string;

  @ApiProperty({
    description: 'Descripción del local',
    example: 'Es un local hecho a medida ideal para negocios de comida',
  })
  @Expose()
  descripcion: string;

  @ApiProperty({
    description: 'Estatus del local',
    example: 'Disponible',
  })
  @Expose()
  estatus: string;

  @ApiProperty({
    example: 1,
    description: 'Piso de la plaza donde se encuentra ubicado el local',
  })
  @Expose()
  @Transform(({ value }) => Number(value))
  piso: number;

  @ApiProperty({
    description: 'Código del local',
    example: '102-B',
  })
  @Expose()
  codigo: string;

  @ApiProperty({
    description: 'Costo del local',
    example: 35000,
  })
  @Expose()
  @Transform(({ value }) => parseFloat(value))
  costo: number;

  @ApiProperty({
    description: 'Superficie del local',
    example: 220.5,
  })
  @Expose()
  @Transform(({ value }) => parseFloat(value))
  superficie: number;

  @ApiProperty({
    example: true,
  })
  @Expose()
  activo: boolean;

  @ApiProperty({
    description: 'Observaciones del local',
    example: 'Es un local hecho a medida ideal para negocios de comida',
  })
  @Expose()
  observaciones: string;

  @ApiProperty({
    description: 'Amenidades del local',
    example: {
      terraza: true,
      baños: true,
      aireAcondicionado: true,
      zonaDeDescarga: true,
      vistaAlPatio: true,
      accesibilidad: true,
      instalacionesElectricasy: true,
      instalacionesDeAgua: true,
    },
  })
  @Expose()
  amenidades: Record<string, any>;
}

export class LocalContratoArrendamientoResponseDto {
  @ApiProperty({
    example: '101-B-2022-2026',
  })
  @Expose()
  folio: string;

  @ApiProperty({
    example: '1990-01-01',
  })
  @Expose()
  fechaInicio: string;

  @ApiProperty({
    example: '1990-01-01',
  })
  @Expose()
  fechaTermino: string;

  @ApiProperty({
    example: true,
  })
  @Expose()
  activo: boolean;

  @ApiProperty({
    description: 'Locatario asociado al local',
    type: () => [LocalLocatarioResponseDto],
  })
  @Expose()
  @Type(() => LocalLocatarioResponseDto)
  locatarios: LocalLocatarioResponseDto[];
}

export class LocalPlazaResponseDto {
  @ApiProperty({
    description: 'Nombre de la plaza a la que pertenece el local',
    example: 'Plaza Galerias Monterrey',
  })
  @Expose()
  nombre: string;

  @ApiProperty({
    description: 'Fecha de inauguración de la plaza',
    example: '2022-01-01',
  })
  @Expose()
  fechaInauguracion: string;
}

export class LocalPerfilResponseDto {
  @ApiProperty({
    description: 'Nombre del arrendatario',
    example: 'Juan',
  })
  @Expose()
  nombre: string;

  @ApiProperty({
    description: 'Apellido paterno del arrendatario',
    example: 'Perez',
  })
  @Expose()
  apellidoPaterno: string;

  @ApiProperty({
    description: 'Apellido materno del arrendatario',
    example: 'Perez',
  })
  @Expose()
  apellidoMaterno: string;

  @ApiProperty({
    description: 'Fecha de nacimiento del arrendatario',
    example: '1990-01-01',
  })
  @Expose()
  fechaNacimiento: string;
}

export class LocalLocatarioResponseDto {
  @ApiProperty({
    description: 'Correo del locatario',
    example: 'correo@test.com',
  })
  @Expose()
  correo: string;

  @ApiProperty({
    description: 'Telefono del locatario',
    example: '1234567890',
  })
  @Expose()
  telefono: string;

  @ApiProperty({
    description: 'RFC del locatario',
    example: 'ABC123456789',
  })
  @Expose()
  rfc: string;

  @ApiProperty({
    description: 'Perfil del locatario',
    type: () => LocalPerfilResponseDto,
  })
  @Expose()
  @Type(() => LocalPerfilResponseDto)
  perfil: LocalPerfilResponseDto;
}

@Exclude()
export class LocalesAdjuntosResponseDto {
  @ApiProperty({
    example: '/uploads/subcarpeta/882371-82874-a23dcf-124f.png',
  })
  @Expose()
  ruta: string;

  @ApiProperty({
    example: LocalFileType.INE,
  })
  @Expose()
  tipoDocumento: string;

  @ApiProperty({
    example: '1990-01-01',
  })
  @Expose()
  fechaVencimiento: string;
}

export class LocalesGetResponseDto extends LocalBaseFields {
  @ApiProperty({
    description: 'Plaza a la que pertenece el local',
    type: () => LocalPlazaResponseDto,
  })
  @Expose()
  @Type(() => LocalPlazaResponseDto)
  plaza: LocalPlazaResponseDto;

  @ApiProperty({
    description: 'Arrendatarios del local',
    type: () => [LocalContratoArrendamientoResponseDto],
  })
  @Expose()
  @Type(() => LocalContratoArrendamientoResponseDto)
  contratos?: LocalContratoArrendamientoResponseDto[];

  @ApiProperty({
    description: 'Adjuntos del local',
    type: () => [LocalesAdjuntosResponseDto],
  })
  @Expose({ name: 'localesAdjuntos' })
  @Type(() => LocalesAdjuntosResponseDto)
  adjuntos?: LocalesAdjuntosResponseDto[];
}

export class LocalesCreateUpdateResponseDto extends LocalBaseFields {
  @ApiProperty({
    description: 'Plaza a la que pertenece el local',
    type: () => LocalPlazaResponseDto,
  })
  @Expose()
  @Type(() => LocalPlazaResponseDto)
  plaza: LocalPlazaResponseDto;
}
