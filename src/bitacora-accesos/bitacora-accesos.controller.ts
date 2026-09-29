import {
  Controller,
  Get,
  Query,
  ParseIntPipe,
  UseGuards,
} from '@nestjs/common';
import { BitacoraAccesosService } from './bitacora-accesos.service';

import { PaginacionDto } from '../common/dtos/paginacion.dto';
import { Roles } from 'src/roles/decorators/get-roles.decorator';
import { RolesEnum } from 'src/roles/enums/roles.enum';
import { RolesGuard } from 'src/roles/guards/roles.guard';

@Roles(RolesEnum.ADMINGOD, RolesEnum.ADMINISTRADOR)
@UseGuards(RolesGuard)
@Controller('bitacora-accesos')
export class BitacoraAccesosController {
  constructor(
    private readonly bitacoraAccesosService: BitacoraAccesosService,
  ) {}

  @Get()
  buscar() {
    return this.bitacoraAccesosService.buscar();
  }

  @Get('usuario/id')
  buscarPorUsuario(@Query('usuarioId', ParseIntPipe) usuarioId: number) {
    return this.bitacoraAccesosService.buscarPorUsuario(+usuarioId);
  }

  @Get('paginacion')
  paginado(@Query() paginacionDto: PaginacionDto) {
    return this.bitacoraAccesosService.paginado(paginacionDto);
  }
}
