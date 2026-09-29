import { Injectable, Logger } from '@nestjs/common';
import { Cron, CronExpression } from '@nestjs/schedule';
import { ContratoService } from 'src/contrato/contrato.service';

@Injectable()
export class ExpiringContract {
  private readonly logger = new Logger(ExpiringContract.name);

  private JobRunning: boolean = false;

  constructor(private readonly contractService: ContratoService) {}

  @Cron(CronExpression.EVERY_DAY_AT_6AM, {
    name: 'expiring-contracts-job',
  })
  async handleExpiringDocuments() {
    if (this.JobRunning) {
      this.logger.warn(
        'JOB DE CONTRATOS POR EXPIRAR YA SE ENCUENTRA EN EJECUCION, OMITIENDO.',
      );
      return;
    }

    this.logger.log('EJECUTANDO JOB DE CONTRATOS POR EXPIRAR');

    this.JobRunning = true;

    try {
      const contracts = await this.contractService.findExpiringContracts();

      this.logger.log(
        `NOTIFICACIONES: Se encontraron ${contracts.length} contratos por expirar`,
      );
    } catch (error) {
      this.logger.error(
        'ERROR AL EJECUTAR JOB DE CONTRATOS POR EXPIRAR',
        error.message,
      );
    } finally {
      this.JobRunning = false;
      this.logger.log('FINALIZANDO JOB DE CONTRATOS POR EXPIRAR');
    }
  }
}
