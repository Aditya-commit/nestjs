import { Global, MiddlewareConsumer, Module, NestModule } from '@nestjs/common';

import { GlobalModuleService } from './global_module.service';
import { GlobalModuleController } from './global_module.controller';

import { LoggerMiddleware } from '../logger/logger.middleware';

{/* NOW THIS MODULE BECOMES GLOBAL THAT MEANS IF I HAVE TO USE THE PROVIDERS EXPORTED BY THIS MODULE IN SUPPOSE OTHER 10 MODULES I DON'T HAVE TO IMPORT THIS SAME MODULE IN 10 DIFFERNET MODULES
ALL I CAN DO IS IMPORT THIS MODULE IN THE ROOT MODULE OR THE BASE MODULE OF THOSE 10 MODULES AND IT WILL AUTOMATICALLY BE AVAILABLE IN OTHER 10 MODULES */}

@Global()
@Module({
  controllers : [GlobalModuleController],
  providers: [GlobalModuleService],
  exports : [GlobalModuleService]
})
export class GlobalModuleModule implements NestModule{
  configure(consumer: MiddlewareConsumer) {
    consumer.apply(LoggerMiddleware).forRoutes(GlobalModuleController)
  }
}