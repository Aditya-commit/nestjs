import { Module } from '@nestjs/common';
import { APP_FILTER } from '@nestjs/core';

import { AppController } from './app.controller';
import { AppService } from './app.service';

import { GlobalImportModule } from './global_import/global_import.module';
import { GlobalImportController } from './global_import/global_import.controller';

import { GlobalModuleModule } from './global_module/global_module.module';
import { GlobalModuleController } from './global_module/global_module.controller';

import { AllExceptionFilter } from 'libs/common/exceptions/AllExceptionFilter';


// WE CAN ALSO DEFINE OUR GUARDS AT MODULE LEVEL USING { provider : 'APP_GUARD' , useClass : 'AuthGuard'}

@Module({
  imports: [GlobalImportModule, GlobalModuleModule],
  controllers: [AppController, GlobalImportController, GlobalModuleController],
  providers: [{ provide : APP_FILTER , useClass : AllExceptionFilter } , AppService],
})
export class AppModule {}
