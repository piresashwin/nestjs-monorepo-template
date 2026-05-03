import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { DatabaseModule } from '@template/database';
import { AuthModule } from '@template/auth';
import { HealthModule } from './health/health.module';
import { IdentityModule } from './modules/identity/identity.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    DatabaseModule.forRoot(process.env.DB_URL || 'postgres://postgres:password@localhost:5432/tradedb'),
    AuthModule.forRoot(),
    HealthModule,
    IdentityModule,
  ],
})
export class AppModule {}
