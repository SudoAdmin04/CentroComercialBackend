import { Injectable, Logger } from '@nestjs/common';
import { Cron, CronExpression } from '@nestjs/schedule';
import { MantenimientosService } from 'src/mantenimientos/mantenimientos.service';

@Injectable()
export class NextMaintenances {
  private readonly logger = new Logger(NextMaintenances.name);
  private jobRunning: boolean = false;

  constructor(private readonly mantenimientosService: MantenimientosService) {}

  @Cron(CronExpression.EVERY_DAY_AT_MIDNIGHT, {
    name: 'next-preventive-maintenances',
  })
  async handleNextMaintenances() {
    if (this.jobRunning) {
      this.logger.warn(
        'JOB DE MANTENIMIENTOS PREVENTIVOS YA SE ENCUENTRA EN EJECUCION, OMITIENDO',
      );
      return;
    }

    this.jobRunning = true;

    try {
      this.logger.log('EJECUTANDO EL JOB DE MANTENIMIENTOS PREVENTIVOS');

      await this.mantenimientosService.findNextMaintenances();
    } catch (error) {
      this.logger.error(
        'ERROR AL EJECUTAR EL JOB DE MANTENIMIENTOS PREVENTIVOS',
        error,
      );
    } finally {
      this.jobRunning = false;
      this.logger.log('FINALIZANDO EL JOB DE MANTENIMIENTOS PREVENTIVOS');
    }
  }
}
