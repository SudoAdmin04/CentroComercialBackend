import { applyDecorators, CanActivate, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';

export function CommonDecorators(
  tag: string,
  ...guards: (Function | CanActivate)[]
) {
  return applyDecorators(
    ApiTags(tag),
    ApiBearerAuth('access-token'),
    UseGuards(...guards),
  );
}
