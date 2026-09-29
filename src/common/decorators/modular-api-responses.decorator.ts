import { applyDecorators, Type } from '@nestjs/common';
import {
  ApiOkResponse,
  ApiCreatedResponse,
  ApiBadRequestResponse,
  ApiNotFoundResponse,
  ApiUnauthorizedResponse,
  ApiForbiddenResponse,
  ApiInternalServerErrorResponse,
  ApiConflictResponse,
  ApiOperation,
} from '@nestjs/swagger';
import { BaseResponseDto } from '../dtos/base-responses.dto';
import { isArray } from 'util';

// -------------------------------------------------------------
// 1. Respuestas Estándar de Seguridad (Aplicable a casi todo)
// -------------------------------------------------------------
export const ApiAuthResponses = () =>
  applyDecorators(
    ApiUnauthorizedResponse({
      description: 'Token JWT inválido o expirado',
      type: BaseResponseDto,
    }),
    ApiForbiddenResponse({
      description: 'No tienes permisos para esta acción',
      type: BaseResponseDto,
    }),
    ApiInternalServerErrorResponse({
      description: 'Error interno del servidor',
      type: BaseResponseDto,
    }),
  );

// -------------------------------------------------------------
// 2. GET (Lista o consulta sin parámetros de ruta propenso a BadRequest)
// -------------------------------------------------------------
export function ApiGetListResponse<TModel extends Type<any>>(
  model: TModel,
  summary: string,
  isArray: boolean = true,
) {
  return applyDecorators(
    ApiOperation({ summary }),
    ApiOkResponse({ type: model, isArray }),
    ApiAuthResponses(),
  );
}

// -------------------------------------------------------------
// 3. GET por ID (Requiere validar ID + puede no existir)
// -------------------------------------------------------------
export function ApiGetOneResponse<TModel extends Type<any>>(
  model: TModel,
  summary: string,
) {
  return applyDecorators(
    ApiOperation({ summary }),
    ApiOkResponse({ type: model }),
    ApiBadRequestResponse({
      description: 'El ID enviado no es un formato válido',
      type: BaseResponseDto,
    }),
    ApiNotFoundResponse({
      description: 'Recurso no encontrado',
      type: BaseResponseDto,
    }),
    ApiAuthResponses(),
  );
}

// -------------------------------------------------------------
// 3. GET con filtros personalizados
// -------------------------------------------------------------
export function ApiGetOneCustomResponse<TModel extends Type<any>>(
  model: TModel,
  summary: string,
) {
  return applyDecorators(
    ApiOperation({ summary }),
    ApiOkResponse({ type: model }),
    ApiBadRequestResponse({
      description: 'Uno o mas parámetros son incorrectos.',
      type: BaseResponseDto,
    }),
    ApiAuthResponses(),
  );
}

// -------------------------------------------------------------
// 4. POST (Creación con Body + Posible Conflicto de Duplicados)
// -------------------------------------------------------------
export function ApiCreateResponse<TModel extends Type<any>>(
  model: TModel,
  summary: string,
) {
  return applyDecorators(
    ApiOperation({ summary }),
    ApiCreatedResponse({ type: model }),
    ApiBadRequestResponse({
      description: 'Errores de validación en el Body',
      type: BaseResponseDto,
    }),
    ApiConflictResponse({
      description: 'El recurso ya existe (ej. nombre duplicado)',
      type: BaseResponseDto,
    }),
    ApiAuthResponses(),
  );
}

// -------------------------------------------------------------
// 5. PATCH / PUT (Edición por ID + Body)
// -------------------------------------------------------------
export function ApiUpdateResponse<TModel extends Type<any>>(
  model: TModel,
  summary: string,
) {
  return applyDecorators(
    ApiOperation({ summary }),
    ApiOkResponse({ type: model }),
    ApiBadRequestResponse({
      description: 'Errores de validación en el Body o ID inválido',
      type: BaseResponseDto,
    }),
    ApiNotFoundResponse({
      description: 'Recurso a actualizar no existe',
      type: BaseResponseDto,
    }),
    ApiAuthResponses(),
  );
}

// -------------------------------------------------------------
// 6. PATCH / PUT DE ESTATUS (Edición por ID + Body)
// -------------------------------------------------------------
export function ApiUpdateStatusResponse(summary: string) {
  return applyDecorators(
    ApiOperation({ summary }),
    ApiOkResponse({ description: 'Recurso actualizado correctamente' }),
    ApiBadRequestResponse({
      description: 'Errores de validación en el Body o ID inválido',
      type: BaseResponseDto,
    }),
    ApiNotFoundResponse({
      description: 'Recurso a actualizar no existe',
      type: BaseResponseDto,
    }),
    ApiAuthResponses(),
  );
}
