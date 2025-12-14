import { Module, DynamicModule, Global } from '@nestjs/common';
import { Pool } from 'pg';

@Global() // 👈 Makes this available everywhere without importing it in every module
@Module({})
export class DatabaseModule {
  static register(): DynamicModule {
    const dbProvider = {
      provide: 'DATABASE_POOL', // 👈 This is the token we will inject later
      useFactory: () => {
        return new Pool({
          user: process.env.POSTGRES_USER,
          host: 'localhost', // In Docker, this would be 'postgres'
          database: process.env.POSTGRES_DB,
          password: process.env.POSTGRES_PASSWORD,
          port: 5432,
          max: 20, // 👈 Connection Pool Size (Vital for high scale)
          idleTimeoutMillis: 30000,
        });
      },
    };

    return {
      module: DatabaseModule,
      providers: [dbProvider],
      exports: [dbProvider], // 👈 Export so other services can use it
    };
  }
}