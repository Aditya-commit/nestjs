import { Test, TestingModule } from '@nestjs/testing';
import { GlobalModuleController } from './global_module.controller';

describe('GlobalModuleController', () => {
  let controller: GlobalModuleController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [GlobalModuleController],
    }).compile();

    controller = module.get<GlobalModuleController>(GlobalModuleController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
