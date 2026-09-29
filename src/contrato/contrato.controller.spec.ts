import { Test, TestingModule } from '@nestjs/testing';
import { ContratosController } from './contrato.controller';
import { ContratoService } from './contrato.service';

describe('ContratosController', () => {
  let controller: ContratosController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [ContratosController],
      providers: [ContratoService],
    }).compile();

    controller = module.get<ContratosController>(ContratosController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
