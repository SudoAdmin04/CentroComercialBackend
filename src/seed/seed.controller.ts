import { Controller, Get } from '@nestjs/common';
import { ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';
import { SeedService } from './seed.service';

@ApiTags('Seed')
@Controller('seed')
export class SeedController {
  constructor(private readonly seedService: SeedService) { }

  @Get()
  @ApiOperation({
    summary: 'Ejecutar seed de datos iniciales',
    description: 'Endpoint que se ejecuta al iniciar el proyecto para cargar los datos por defecto necesarios para arrancar la aplicación (roles, usuarios, pantallas y permisos).',
  })
  @ApiResponse({ status: 200, description: 'Seed ejecutado correctamente.' })
  executeSeed() {
    return this.seedService.executeSeed();
  }
}
