import { Test, TestingModule } from '@nestjs/testing';
import { AlmacenOrdenService } from './almacen-orden.service';

describe('AlmacenOrdenService', () => {
  let service: AlmacenOrdenService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [AlmacenOrdenService],
    }).compile();

    service = module.get<AlmacenOrdenService>(AlmacenOrdenService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
