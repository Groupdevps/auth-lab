// src/auth/auth.module.ts
import { Module } from '@nestjs/common';
import { AuthController } from './auth.controller';
import { AuthService } from './auth.service';
import { SecurityService } from '../common/security.service';

@Module({
  controllers: [AuthController],
  providers: [AuthService, SecurityService],
})
export class AuthModule {}