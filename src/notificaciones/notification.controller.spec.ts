import { Test, TestingModule } from '@nestjs/testing';
import { NotificacionesController } from './notificacion.controller';
import { NotificationService } from './notification.service';

describe('NotificacionesController', () => {
  let controller: NotificacionesController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [NotificacionesController],
      providers: [NotificationService],
    }).compile();

    controller = module.get<NotificacionesController>(NotificacionesController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
