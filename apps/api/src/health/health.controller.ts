import { Controller, Get } from '@nestjs/common';

import {
  ApiOkResponse,
  ApiOperation,
  ApiServiceUnavailableResponse,
  ApiTags,
} from '@nestjs/swagger';

import { HealthService } from './health.service.js';

@ApiTags('Health')
@Controller('health')
export class HealthController {
  constructor(private readonly healthService: HealthService) {}

  @Get()
  @ApiOperation({ summary: 'Check application liveness' })
  @ApiOkResponse({ description: 'Application is running.' })
  getLiveness() {
    return this.healthService.getLiveness();
  }

  @Get('ready')
  @ApiOperation({ summary: 'Check application readiness' })
  @ApiOkResponse({ description: 'Application is ready.' })
  @ApiServiceUnavailableResponse({
    description: 'Application is not ready.',
  })
  checkReadiness() {
    return this.healthService.checkReadiness();
  }

  @Get('db')
  @ApiOperation({ summary: 'Check database connectivity' })
  @ApiOkResponse({ description: 'Database connection is healthy.' })
  @ApiServiceUnavailableResponse({
    description: 'Database connection is unavailable.',
  })
  checkDatabase() {
    return this.healthService.checkDatabase();
  }
}