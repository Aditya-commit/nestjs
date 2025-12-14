import { Module } from '@nestjs/common';
import { GlobalImportController } from './global_import.controller';

@Module({
  controllers: [GlobalImportController]
})
export class GlobalImportModule {}
