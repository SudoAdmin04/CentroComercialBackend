import { Module } from '@nestjs/common';
import { ContratoService } from './contrato.service';
import { ContratoController } from './contrato.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Contrato } from './entity/contrato.entity';
import { LocalModule } from 'src/local/local.module';
import { ContratoNotificationListener } from './contrato-notification.listener';

@Module({
  imports: [TypeOrmModule.forFeature([Contrato]), LocalModule],
  controllers: [ContratoController],
  providers: [ContratoService, ContratoNotificationListener],
  exports: [ContratoService],
})
export class ContratoModule {}
