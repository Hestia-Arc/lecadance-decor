import {
  Injectable,
  Logger,
  ServiceUnavailableException,
} from '@nestjs/common';

import { PrismaService } from '../prisma/prisma.service.js';

@Injectable()
export class HealthService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly logger = new Logger(HealthService.name),
  ) {}

  getLiveness() {
    return {
      status: 'ok',
      timestamp: new Date().toISOString(),
      uptime: process.uptime(),
    };
  }

  async checkDatabase() {
    try {
      await this.prisma.$queryRaw`SELECT 1`;

      return {
        status: 'ok',
        database: 'connected',
      };
    } catch (error: unknown) {
      const errorName = error instanceof Error ? error.name : 'UnknownError';

      const errorCode =
        typeof error === 'object' && error !== null && 'code' in error
          ? String(error.code)
          : 'unknown';

      this.logger.error(
        `Database health check failed: ${errorName}; code=${errorCode}`,
      );

      throw new ServiceUnavailableException({
        status: 'error',
        database: 'disconnected',
      });
    }
  }

  async checkReadiness() {
    try {
      await this.prisma.$queryRaw`SELECT 1`;

      return {
        status: 'ok',
        checks: {
          database: 'connected',
        },
      };
    } catch (error: unknown) {
      const errorName = error instanceof Error ? error.name : 'UnknownError';

      const errorCode =
        typeof error === 'object' && error !== null && 'code' in error
          ? String(error.code)
          : 'unknown';

      this.logger.error(
        `Database health check failed: ${errorName}; code=${errorCode}`,
      );

      throw new ServiceUnavailableException({
        status: 'error',
        checks: {
          database: 'disconnected',
        },
      });
    }
  }
}
