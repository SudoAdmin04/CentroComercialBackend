import { Module } from '@nestjs/common';
import { CatalogosController } from './catalogos.controller';

@Module({
  controllers: [CatalogosController],
  providers: [],
})
export class CatalogosModule {}
