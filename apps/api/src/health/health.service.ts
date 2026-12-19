import {
  Injectable,
  Logger,
  ServiceUnavailableException,
} from '@nestjs/common';

import { PrismaService } from '../prisma/prisma.service.js';

@Injectable()
export class HealthService {
  private readonly logger = new Logger(HealthService.name);

  constructor(private readonly prisma: PrismaService) {}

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
      const errorDetails =
        typeof error === 'object' && error !== null && 'meta' in error
          ? error.meta
          : undefined;

      this.logger.error(
        `Database health check failed: ${
          error instanceof Error ? error.message : 'Unknown error'
        }`,
        JSON.stringify(errorDetails),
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
      const errorDetails =
        typeof error === 'object' && error !== null && 'meta' in error
          ? error.meta
          : undefined;

      this.logger.error(
        `Database health check failed: ${
          error instanceof Error ? error.message : 'Unknown error'
        }`,
        JSON.stringify(errorDetails),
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
