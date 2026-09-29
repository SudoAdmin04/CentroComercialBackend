import { ApiProperty } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import {
  IsArray,
  IsDateString,
  IsNotEmpty,
  IsNumber,
  IsString,
} from 'class-validator';

export class CreateContractRequestDto {
  @ApiProperty({
    example: [1, 10, 15],
  })
  @IsArray()
  @IsNotEmpty()
  @Type(() => Number)
  locatariosIds: number[];

  @ApiProperty({
    example: '1990-01-01',
  })
  @IsDateString()
  @IsNotEmpty()
  fechaInicio: string;

  @ApiProperty({
    example: '1990-01-01',
  })
  @IsDateString()
  @IsNotEmpty()
  fechaTermino: string;

  @ApiProperty({
    example: 1,
  })
  @IsNotEmpty()
  @IsNumber()
  localId: number;
}
