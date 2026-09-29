import { Module } from '@nestjs/common';
import { PlazasService } from './plazas.service';
import { PlazasController } from './plazas.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Plaza } from './entities/plaza.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Plaza])],
  controllers: [PlazasController],
  providers: [PlazasService],
  exports: [PlazasService],
})
export class PlazasModule {}
