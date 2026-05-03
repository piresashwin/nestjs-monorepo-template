import { DynamicModule, Global, Module } from '@nestjs/common';
import { createDatabaseClient } from './client';

export const DB_CONNECTION = 'DB_CONNECTION';

@Global()
@Module({})
export class DatabaseModule {
  static forRoot(connectionString: string): DynamicModule {
    const dbProvider = {
      provide: DB_CONNECTION,
      useFactory: () => createDatabaseClient(connectionString),
    };

    return {
      module: DatabaseModule,
      providers: [dbProvider],
      exports: [dbProvider],
    };
  }
}
