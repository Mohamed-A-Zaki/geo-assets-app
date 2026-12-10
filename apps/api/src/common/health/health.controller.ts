import { Controller, Get } from '@nestjs/common';
import { ApiOkResponse, ApiTags } from '@nestjs/swagger';
import type { ApiSuccess } from '@geo/shared-types';

@ApiTags('health')
@Controller('health')
export class HealthController {
  @Get()
  @ApiOkResponse({ description: 'The API is running.' })
  check(): ApiSuccess<{ status: 'ok' }> {
    return { data: { status: 'ok' } };
  }
}
