{/* Keep the app.module as clean as possible */}

import { Module } from '@nestjs/common';
import { APP_FILTER } from '@nestjs/core';

import { AppController } from './app.controller';

import { AppService } from './app.service';

import { GlobalImportModule } from './global_import/global_import.module';
import { GlobalModuleModule } from './global_module/global_module.module';

import { AllExceptionFilter } from 'libs/common/exceptions/AllExceptionFilter';

// WE CAN ALSO DEFINE OUR GUARDS AT MODULE LEVEL USING { provider : 'APP_GUARD' , useClass : 'AuthGuard'}

@Module({
  imports: [GlobalImportModule, GlobalModuleModule],
  controllers: [AppController],
  providers: [{ provide : APP_FILTER , useClass : AllExceptionFilter } , AppService],
})
export class AppModule {}
