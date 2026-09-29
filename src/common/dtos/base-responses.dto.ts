import { Type } from '@nestjs/common';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Exclude, plainToInstance } from 'class-transformer';

// export abstract class BaseOkResponse {
//   @ApiPropertyOptional({
//     description: 'Código de estado de la respuesta',
//     example: 200,
//   })
//   @IsOptional()
//   status: number;
//   @ApiProperty({
//     description: 'Mensaje de respuesta',
//     example: 'Operación exitosa',
//   })
//   message: string;
// }

export class BaseResponseDto {
  @ApiProperty({
    example: 'Mensaje de error personalizado',
  })
  message: string;

  @ApiProperty({
    example: 'Mensaje de error real tecnico',
  })
  error: string;

  @ApiProperty({
    example: 400,
  })
  statusCode: number;
}

export class TransformResponse {
  static fromEntity<T>(modelClass: Type<T>, entity: any): T {
    return plainToInstance(modelClass, entity, {
      excludeExtraneousValues: true,
    });
  }

  static fromEntityArray<T>(modelClass: Type<T>, entityArray: any[]): T[] {
    return entityArray.map((entity) => this.fromEntity(modelClass, entity));
  }
}
