import { Injectable, UnauthorizedException } from '@nestjs/common';
import { createClient, SupabaseClient } from '@supabase/supabase-js';
import { AuthUser, IAuthAdapter } from '../auth.adapter.port';

@Injectable()
export class SupabaseAdapter implements IAuthAdapter {
  private supabase: SupabaseClient;

  constructor() {
    const supabaseUrl = process.env.SUPABASE_URL;
    const supabaseAnonKey = process.env.SUPABASE_ANON_KEY;

    if (!supabaseUrl || !supabaseAnonKey) {
      throw new Error('Supabase configuration missing');
    }

    this.supabase = createClient(supabaseUrl, supabaseAnonKey);
  }

  async verifyToken(token: string): Promise<AuthUser> {
    const { data: { user }, error } = await this.supabase.auth.getUser(token);

    if (error || !user || !user.email) {
      throw new UnauthorizedException('Invalid or expired token');
    }

    return {
      id: user.id,
      email: user.email,
      role: user.role,
    };
  }
}
