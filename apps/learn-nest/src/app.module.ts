import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { GlobalImportModule } from './global_import/global_import.module';
import { GlobalModuleController } from './global_module/global_module.controller';
import { GlobalModuleModule } from './global_module/global_module.module';
import { GlobalImportController } from './global_import/global_import.controller';

@Module({
  imports: [GlobalImportModule, GlobalModuleModule],
  controllers: [AppController, GlobalImportController, GlobalModuleController],
  providers: [AppService],
})
export class AppModule {}
