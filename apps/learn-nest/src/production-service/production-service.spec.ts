import { Test, TestingModule } from '@nestjs/testing';
import { ProductionService } from './production-service';

describe('ProductionService', () => {
  let provider: ProductionService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [ProductionService],
    }).compile();

    provider = module.get<ProductionService>(ProductionService);
  });

  it('should be defined', () => {
    expect(provider).toBeDefined();
  });
});
