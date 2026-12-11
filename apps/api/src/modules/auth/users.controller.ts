import {
  Body,
  Controller,
  Get,
  Param,
  ParseUUIDPipe,
  Patch,
  Post,
  Query,
} from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import type { AccountSummary, ApiSuccess, Paginated } from '@geo/shared-types';
import { Roles } from './decorators/roles.decorator.js';
import { UsersService } from './users.service.js';
import { CreateAccountDto } from './dto/create-account.dto.js';
import { ListAccountsQueryDto } from './dto/list-accounts.query.js';
import { UpdateAccountDto } from './dto/update-account.dto.js';
import { UpdateAccountStatusDto } from './dto/update-account-status.dto.js';

const uuidPipe = new ParseUUIDPipe({ version: '7' });

@ApiTags('accounts')
@Roles('system_admin')
@Controller('users')
export class UsersController {
  constructor(private readonly users: UsersService) {}

  @Get()
  list(@Query() query: ListAccountsQueryDto): Promise<Paginated<AccountSummary>> {
    return this.users.list(query);
  }

  @Get(':id')
  async getById(@Param('id', uuidPipe) id: string): Promise<ApiSuccess<AccountSummary>> {
    return { data: await this.users.getById(id) };
  }

  @Post()
  async create(@Body() dto: CreateAccountDto): Promise<ApiSuccess<AccountSummary>> {
    return { data: await this.users.create(dto) };
  }

  @Patch(':id')
  async update(
    @Param('id', uuidPipe) id: string,
    @Body() dto: UpdateAccountDto,
  ): Promise<ApiSuccess<AccountSummary>> {
    return { data: await this.users.update(id, dto) };
  }

  @Patch(':id/status')
  async setStatus(
    @Param('id', uuidPipe) id: string,
    @Body() dto: UpdateAccountStatusDto,
  ): Promise<ApiSuccess<AccountSummary>> {
    return { data: await this.users.setStatus(id, dto) };
  }
}
