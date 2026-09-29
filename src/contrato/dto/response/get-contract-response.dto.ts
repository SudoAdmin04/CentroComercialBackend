import { ApiProperty } from '@nestjs/swagger';
import { CreateContractResponseDto } from './create-contract-response.dto';
import { Expose, Type } from 'class-transformer';

export class ContractLocatarioProfileDataDto {
  @ApiProperty({
    example: 'Juan',
  })
  @Expose()
  nombre: string;

  @ApiProperty({
    example: 'Perez',
  })
  @Expose()
  apellidoPaterno: string;

  @ApiProperty({
    example: 'Perez',
  })
  @Expose()
  apellidoMaterno: string;
}

export class ContractLocatarioDataDto {
  @ApiProperty({
    example: 'Juan',
  })
  @Expose()
  nombreUsuario: string;

  @ApiProperty({
    example: 'correo@test.com',
  })
  @Expose()
  correo: string;

  @ApiProperty({
    example: 'LICO929391HNL2LVA1',
  })
  @Expose()
  rfc: string;

  @ApiProperty({
    example: '1234567890',
  })
  @Expose()
  telefono: string;

  @ApiProperty({
    type: ContractLocatarioProfileDataDto,
  })
  @Type(() => ContractLocatarioProfileDataDto)
  @Expose()
  perfil: ContractLocatarioProfileDataDto;
}

export class ContractPlazaDataDto {
  @ApiProperty({
    example: 'Plaza Paseo La Fe',
  })
  @Expose()
  nombre: string;

  @ApiProperty({
    example: '1990-01-01',
  })
  @Expose()
  fechaInauguracion: string;
}

export class ContractLocalDataDto {
  @ApiProperty({
    example: 1,
  })
  @Expose()
  id: number;

  @ApiProperty({
    example: 'Local 3 Planta alta',
  })
  @Expose()
  nombre: string;

  @ApiProperty({
    type: () => ContractPlazaDataDto,
  })
  @Expose()
  @Type(() => ContractPlazaDataDto)
  plaza: ContractPlazaDataDto;
}

export class GetContractResponseDto extends CreateContractResponseDto {
  @ApiProperty({
    example: true,
  })
  @Expose()
  activo: boolean;

  @ApiProperty({
    type: [ContractLocatarioDataDto],
  })
  @Type(() => ContractLocatarioDataDto)
  @Expose()
  locatarios: ContractLocatarioDataDto[];

  @ApiProperty({
    type: ContractLocalDataDto,
  })
  @Type(() => ContractLocalDataDto)
  @Expose()
  local: ContractLocalDataDto;
}
