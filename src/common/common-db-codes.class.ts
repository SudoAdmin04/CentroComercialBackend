import { HttpStatus } from '@nestjs/common';

export class CommonDbErrorCodes {
  /* PostgreSQL error codes */

  /** El registro ya existe o viola una restricción de duplicados */
  static readonly UNIQUE_VIOLATION = '23505';

  /** No se puede procesar la solicitud porque la entidad relacionada no existe o está vinculada */
  static readonly FORFEIGN_KEY_VIOLATION = '23503';

  /** Faltan campos obligatorios en la base de datos */
  static readonly NOT_NULL_VIOLATION = '23502';
}

export interface PostgresErrorConfig {
  statusCode: HttpStatus;
  error: string;
  message: string;
}

export const POSTGRES_ERROR_MAP: Record<string, PostgresErrorConfig> = {
  [CommonDbErrorCodes.UNIQUE_VIOLATION]: {
    statusCode: HttpStatus.CONFLICT,
    message: 'El registro ya existe o viola una restricción de duplicados',
    error: '',
  },
  [CommonDbErrorCodes.FORFEIGN_KEY_VIOLATION]: {
    statusCode: HttpStatus.BAD_REQUEST,
    message: 'El registro ya existe o viola una restricción de duplicados',
    error: '',
  },
  [CommonDbErrorCodes.NOT_NULL_VIOLATION]: {
    statusCode: HttpStatus.BAD_REQUEST,
    message: 'El registro ya existe o viola una restricción de duplicados',
    error: '',
  },
};

export const DbErrorMessages = (
  errorCode: any,
  isProduction: boolean,
  technicalDetail: string,
): PostgresErrorConfig => {
  const mappedError = POSTGRES_ERROR_MAP[errorCode];

  if (!mappedError) {
    return {
      statusCode: HttpStatus.BAD_REQUEST,
      message: 'Error en la consulta de base de datos',
      error: isProduction ? 'Bad Request' : technicalDetail,
    };
  }

  return {
    ...mappedError,
    error: isProduction ? mappedError.error : technicalDetail,
  };
};
