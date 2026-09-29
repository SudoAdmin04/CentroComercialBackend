import { Test, TestingModule } from '@nestjs/testing';
import { UnidadMedidaController } from './unidad-medida.controller';

describe('UnidadMedidaController', () => {
  let controller: UnidadMedidaController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [UnidadMedidaController],
    }).compile();

    controller = module.get<UnidadMedidaController>(UnidadMedidaController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
