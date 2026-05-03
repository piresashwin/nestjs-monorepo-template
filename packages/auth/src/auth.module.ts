import { DynamicModule, Module } from '@nestjs/common';
import { SupabaseAdapter } from './adapters/supabase.adapter';
import { JWTAdapter } from './adapters/jwt.adapter';

export const AUTH_ADAPTER = 'IAuthAdapter';

@Module({})
export class AuthModule {
  static forRoot(): DynamicModule {
    const provider = process.env.AUTH_PROVIDER || 'supabase';
    
    const AuthProvider = {
      provide: AUTH_ADAPTER,
      useClass: provider === 'jwt' ? JWTAdapter : SupabaseAdapter,
    };

    return {
      module: AuthModule,
      providers: [AuthProvider],
      exports: [AuthProvider],
    };
  }
}
