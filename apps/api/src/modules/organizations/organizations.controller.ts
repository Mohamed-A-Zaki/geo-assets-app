import { Body, Controller, Post } from '@nestjs/common';
import {
  ApiBadRequestResponse,
  ApiConflictResponse,
  ApiCreatedResponse,
  ApiOperation,
  ApiTags,
} from '@nestjs/swagger';
import type { ApiSuccess } from '@geo/shared-types';
import { RegisterOrganizationDto } from './dto/register-organization.dto.js';
import { OrganizationsService, type RegistrationResult } from './organizations.service.js';

@ApiTags('organizations')
@Controller('organizations')
export class OrganizationsController {
  constructor(private readonly organizationsService: OrganizationsService) {}

  @Post('register')
  @ApiOperation({ summary: 'Register an organization and its first Organization Admin' })
  @ApiCreatedResponse({
    description: 'The organization and its Organization Admin were created.',
    schema: {
      example: {
        data: {
          organization: {
            id: '6f1c2f6e-6b4d-4a9b-9f7a-1b2c3d4e5f60',
            name: 'Acme Corporation',
            contactEmail: 'contact@acme.example',
          },
          admin: {
            id: '9a8b7c6d-5e4f-4a3b-8c2d-1e0f9a8b7c6d',
            email: 'admin@acme.example',
            role: 'ORGANIZATION_ADMIN',
            organizationId: '6f1c2f6e-6b4d-4a9b-9f7a-1b2c3d4e5f60',
          },
        },
      },
    },
  })
  @ApiBadRequestResponse({ description: 'Validation failed for one or more fields.' })
  @ApiConflictResponse({ description: 'Organization name, contact email, or admin email is already in use.' })
  async register(@Body() dto: RegisterOrganizationDto): Promise<ApiSuccess<RegistrationResult>> {
    return { data: await this.organizationsService.register(dto) };
  }
}
