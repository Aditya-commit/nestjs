import { Test, TestingModule } from '@nestjs/testing';
import { GlobalImportController } from './global_import.controller';

describe('GlobalImportController', () => {
  let controller: GlobalImportController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [GlobalImportController],
    }).compile();

    controller = module.get<GlobalImportController>(GlobalImportController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
