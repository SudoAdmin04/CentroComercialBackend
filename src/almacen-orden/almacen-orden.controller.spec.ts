import { Test, TestingModule } from '@nestjs/testing';
import { AlmacenOrdenController } from './almacen-orden.controller';
import { AlmacenOrdenService } from './almacen-orden.service';

describe('AlmacenOrdenController', () => {
  let controller: AlmacenOrdenController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [AlmacenOrdenController],
      providers: [AlmacenOrdenService],
    }).compile();

    controller = module.get<AlmacenOrdenController>(AlmacenOrdenController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
