import { Test, TestingModule } from '@nestjs/testing';
import { LocalController } from './local.controller';
import { LocalesService } from './local.service';

describe('LocalesController', () => {
  let controller: LocalController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [LocalController],
      providers: [LocalesService],
    }).compile();

    controller = module.get<LocalController>(LocalController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
