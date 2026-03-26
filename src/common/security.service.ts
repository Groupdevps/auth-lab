// src/common/security.service.ts
import { Injectable, Logger } from '@nestjs/common';

@Injectable()
export class SecurityService {
  private readonly logger = new Logger(SecurityService.name);

  private attempts = new Map<string, { count: number; lastAttempt: number }>();
  private blockedIps = new Map<string, number>();

  private MAX_ATTEMPTS = 5;
  private BLOCK_TIME = 60 * 1000; // 1 minuto

  isBlocked(ip: string): boolean {
    const blockTime = this.blockedIps.get(ip);
    if (!blockTime) return false;

    if (Date.now() > blockTime) {
      this.blockedIps.delete(ip);
      return false;
    }

    return true;
  }

  registerAttempt(ip: string, success: boolean) {
    if (success) {
      this.attempts.delete(ip);
      return;
    }

    const record = this.attempts.get(ip) || { count: 0, lastAttempt: 0 };
    record.count++;
    record.lastAttempt = Date.now();

    this.attempts.set(ip, record);

    this.logger.warn(`❌ Intento fallido desde IP: ${ip} | Intentos: ${record.count}`);

    if (record.count >= this.MAX_ATTEMPTS) {
      this.blockedIps.set(ip, Date.now() + this.BLOCK_TIME);

      this.logger.error(`🚫 IP BLOQUEADA: ${ip} por múltiples intentos fallidos`);
    }
  }
}