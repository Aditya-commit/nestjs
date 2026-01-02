import { Test, TestingModule } from '@nestjs/testing';
import { DevelopmentService } from './development-service';

describe('DevelopmentService', () => {
  let provider: DevelopmentService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [DevelopmentService],
    }).compile();

    provider = module.get<DevelopmentService>(DevelopmentService);
  });

  it('should be defined', () => {
    expect(provider).toBeDefined();
  });
});
