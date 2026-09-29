import { Injectable, Logger } from '@nestjs/common';
import { Cron, CronExpression } from '@nestjs/schedule';
import { InventarioService } from 'src/almacen/services/inventario/inventario.service';

@Injectable()
export class MinimumStockJob {
  private readonly logger = new Logger(MinimumStockJob.name);
  private jobRunning: boolean = false;

  constructor(private readonly inventarioService: InventarioService) {}

  @Cron(CronExpression.EVERY_DAY_AT_MIDNIGHT, {
    name: 'minimum-stock',
  })
  async handleMinimumStock() {
    if (this.jobRunning) {
      this.logger.warn(
        'JOB DE STOCK MINIMO YA SE ENCUENTRA EN EJECUCION, OMITIENDO',
      );
      return;
    }

    this.jobRunning = true;

    try {
      this.logger.log('EJECUTANDO EL JOB DE STOCK MINIMO');

      await this.inventarioService.findMinimumStockProducts();
    } catch (error) {
      this.logger.error('ERROR AL EJECUTAR EL JOB DE STOCK MINIMO', error);
    } finally {
      this.jobRunning = false;
      this.logger.log('FINALIZANDO EL JOB DE STOCK MINIMO');
    }
  }
}
