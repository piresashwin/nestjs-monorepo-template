import { Injectable, UnauthorizedException } from '@nestjs/common';
import * as jwt from 'jsonwebtoken';
import { AuthUser, IAuthAdapter } from '../auth.adapter.port';

@Injectable()
export class JWTAdapter implements IAuthAdapter {
  private readonly secret = process.env.JWT_SECRET || 'fallback_secret';

  async verifyToken(token: string): Promise<AuthUser> {
    try {
      const decoded = jwt.verify(token, this.secret) as any;
      return {
        id: decoded.sub || decoded.id,
        email: decoded.email,
        role: decoded.role,
      };
    } catch (error) {
      throw new UnauthorizedException('Invalid or expired token');
    }
  }
}
