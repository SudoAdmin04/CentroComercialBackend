import { Module } from '@nestjs/common';
import { ExpiringContract } from './expiring-contract.job';
import { ContratoModule } from 'src/contrato/contrato.module';
import { LocalModule } from 'src/local/local.module';
import { ExpiringLocalDocument } from './expiring-local-document.job';
import { NextMaintenances } from './maintenances.job';
import { MantenimientosModule } from 'src/mantenimientos/mantenimientos.module';
import { AlmacenModule } from 'src/almacen/almacen.module';
import { MinimumStockJob } from './minimum-stock.job';

@Module({
  imports: [ContratoModule, LocalModule, MantenimientosModule, AlmacenModule],
  providers: [
    ExpiringContract,
    ExpiringLocalDocument,
    NextMaintenances,
    MinimumStockJob,
  ],
})
export class JobModule {}
