import { Module } from '@nestjs/common';
import { LocalService } from './local.service';
import { LocalController } from './local.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Local } from './entity/local.entity';
import { LocalAdjunto } from './entity/local-adjuntos.entity';
import { UploadsModule } from 'src/uploads/uploads.module';
import { LocalNotificationListener } from './local-notifications.listener';

@Module({
  imports: [TypeOrmModule.forFeature([Local, LocalAdjunto]), UploadsModule],
  controllers: [LocalController],
  providers: [LocalService, LocalNotificationListener],
  exports: [LocalService],
})
export class LocalModule {}
