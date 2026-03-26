// src/auth/auth.service.ts
import { Injectable } from '@nestjs/common';

@Injectable()
export class AuthService {
  private readonly user = {
    username: 'admin',
    password: '123456',
  };

  validateUser(username: string, password: string): boolean {
    return (
      username === this.user.username &&
      password === this.user.password
    );
  }
}