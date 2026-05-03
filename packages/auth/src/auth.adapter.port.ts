export interface AuthUser {
  id: string;
  email: string;
  role?: string;
}

export interface IAuthAdapter {
  verifyToken(token: string): Promise<AuthUser>;
}
