// src/auth/auth.controller.ts
import {
  Controller,
  Post,
  Body,
  Req,
  UnauthorizedException,
  ForbiddenException,
} from '@nestjs/common';
import type { Request } from 'express';
import { AuthService } from './auth.service';
import { SecurityService } from '../common/security.service';

@Controller('auth')
export class AuthController {
  constructor(
    private authService: AuthService,
    private securityService: SecurityService,
  ) {}

  @Post('login')
  login(@Body() body: any, @Req() req: Request) {
    const ip = req.ip ?? req.socket.remoteAddress ?? 'unknown';

    // 🔴 Verificar si está bloqueado
    if (this.securityService.isBlocked(ip)) {
      throw new ForbiddenException('IP bloqueada temporalmente');
    }

    const isValid = this.authService.validateUser(
      body.username,
      body.password,
    );

    // Registrar intento
    this.securityService.registerAttempt(ip, isValid);

    if (!isValid) {
      throw new UnauthorizedException('Credenciales incorrectas');
    }

    return {
      message: 'Login exitoso',
    };
  }
}