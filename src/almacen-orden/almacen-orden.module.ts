import { Module } from '@nestjs/common';
import { AlmacenOrdenService } from './almacen-orden.service';
import { AlmacenOrdenController } from './almacen-orden.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AlmacenOrden } from './entities/almacen-orden.entity';
import { AlmacenOrdenDetalle } from './entities/almacen-orden-detalle.entity';
import { AlmacenModule } from 'src/almacen/almacen.module';

@Module({
  imports: [
    TypeOrmModule.forFeature([AlmacenOrden, AlmacenOrdenDetalle]),
    AlmacenModule,
  ],
  controllers: [AlmacenOrdenController],
  providers: [AlmacenOrdenService],
  exports: [AlmacenOrdenService],
})
export class AlmacenOrdenModule {}
