import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';

export interface DatabaseConnectionConfig {
  host: string;
  port: number;
  name: string;
  user: string;
  password: string;
}

@Injectable()
export class AppConfigService {
  constructor(private readonly config: ConfigService) {}

  get nodeEnv(): string {
    return this.config.getOrThrow<string>('NODE_ENV');
  }

  get port(): number {
    return this.config.getOrThrow<number>('API_PORT');
  }

  get webOrigin(): string {
    return this.config.getOrThrow<string>('WEB_ORIGIN');
  }

  get swaggerEnabled(): boolean {
    return this.config.getOrThrow<boolean>('SWAGGER_ENABLED');
  }

  get jwtAccessSecret(): string {
    return this.config.getOrThrow<string>('JWT_ACCESS_SECRET');
  }

  get jwtRefreshSecret(): string {
    return this.config.getOrThrow<string>('JWT_REFRESH_SECRET');
  }

  get database(): DatabaseConnectionConfig {
    return {
      host: this.config.getOrThrow<string>('DATABASE_HOST'),
      port: this.config.getOrThrow<number>('DATABASE_PORT'),
      name: this.config.getOrThrow<string>('DATABASE_NAME'),
      user: this.config.getOrThrow<string>('DATABASE_USER'),
      password: this.config.getOrThrow<string>('DATABASE_PASSWORD'),
    };
  }
}
