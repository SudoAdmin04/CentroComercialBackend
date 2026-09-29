import { createParamDecorator, ExecutionContext } from '@nestjs/common';
import { ITokenPayload } from 'src/auth/interfaces/ITokenPayload.interface';

export const GetUser = createParamDecorator(
  (data: string | undefined, ctx: ExecutionContext): ITokenPayload => {
    // 1. Extraemos la petición HTTP
    const request = ctx.switchToHttp().getRequest();
    const user: ITokenPayload = request.user;

    // 2. Si pasas una propiedad específica, ej: @GetUser('id'), retorna solo ese campo
    if (data) {
      return user?.[data];
    }

    // 3. Si no pasas argumentos, retorna todo el objeto req.user
    return user;
  },
);
