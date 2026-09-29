import { Injectable, Logger } from '@nestjs/common';
import { Cron, CronExpression } from '@nestjs/schedule';
import { LocalService } from 'src/local/local.service';

@Injectable()
export class ExpiringLocalDocument {
  private readonly logger = new Logger(ExpiringLocalDocument.name);
  private jobRunning: boolean = false;

  constructor(private readonly localService: LocalService) {}

  @Cron(CronExpression.EVERY_DAY_AT_6AM, {
    name: 'expiring-local-document-job',
  })
  async handleExpiringLocalDocuments() {
    if (this.jobRunning) {
      this.logger.warn(
        'JOB DE DOCUMENTOS POR EXPIRAR YA SE ENCUENTRA EN EJECUCION, OMITIENDO.',
      );
      return;
    }
    this.jobRunning = true;

    try {
      this.logger.log('EJECUTANDO JOB DE DOCUMENTOS POR EXPIRAR');
      const expiringDocuments = await this.localService.findExpiringDocuments();
      this.logger.log(
        `SE ENCONTRARON ${expiringDocuments.length} DOCUMENTOS POR EXPIRAR`,
      );
    } catch (error) {
      this.logger.error(
        `ERROR AL EJECUTAR EL JOB DE DOCUMENTOS POR EXPIRAR`,
        error,
      );
    } finally {
      this.jobRunning = false;
      this.logger.log('FINALIZANDO JOB DE DOCUMENTOS POR EXPIRAR');
    }
  }
}
