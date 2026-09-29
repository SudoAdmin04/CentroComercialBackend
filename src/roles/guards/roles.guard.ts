// src/auth/guards/roles.guard.ts
import {
  Injectable,
  CanActivate,
  ExecutionContext,
  ForbiddenException,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { RolesEnum } from '../enums/roles.enum';
import { ROLES_KEY } from '../decorators/get-roles.decorator';
import type { ITokenPayload } from 'src/auth/interfaces/ITokenPayload.interface';

@Injectable()
export class RolesGuard implements CanActivate {
  constructor(private reflector: Reflector) {}

  canActivate(context: ExecutionContext): boolean {
    // 1. Obtenemos los roles requeridos del decorador @Roles
    const requiredRoles = this.reflector.getAllAndOverride<RolesEnum[]>(
      ROLES_KEY,
      [context.getHandler(), context.getClass()],
    );

    // const isPublic = this.reflector.getAllAndOverride<boolean>(IS_PUBLIC_KEY, [
    //   context.getHandler(),
    //   context.getClass(),
    // ]);

    // // Si el endpoint no tiene @Roles, es público para cualquier logueado
    // if (isPublic || !requiredRoles) {
    //   return true;
    // }

    // 2. Obtenemos el usuario del Request (inyectado previamente por el JwtAuthGuard)
    const request = context.switchToHttp().getRequest();
    const user = request.user as ITokenPayload;

    // 3. Validamos si el rol del usuario está en la lista permitida
    const hasPermission = requiredRoles.some(
      (role) => user.rolNombre.toLowerCase() === role.toLowerCase(),
    );

    if (!hasPermission) {
      throw new ForbiddenException(
        'No tienes permisos para realizar esta acción',
      );
    }

    return hasPermission;
  }
}
