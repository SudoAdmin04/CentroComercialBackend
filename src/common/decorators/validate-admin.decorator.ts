import { createParamDecorator, ExecutionContext } from '@nestjs/common';
import type { ITokenPayload } from 'src/auth/interfaces/ITokenPayload.interface';
import { RolesEnum } from 'src/roles/enums/roles.enum';

export const ValidateAdmin = createParamDecorator(
  (data: unknown, ctx: ExecutionContext): boolean => {
    const request = ctx.switchToHttp().getRequest();
    const user: ITokenPayload = request.user;

    if (
      user.rolNombre.toUpperCase() !== RolesEnum.ADMINISTRADOR &&
      user.rolNombre.toUpperCase() !== RolesEnum.ADMINGOD
    ) {
      return false;
    }

    return true;
  },
);
