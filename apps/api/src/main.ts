import 'reflect-metadata';
import { Logger } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { AppModule } from './app.module.js';
import { AllExceptionsFilter } from './common/filters/all-exceptions.filter.js';
import { createValidationPipe } from './common/pipes/create-validation-pipe.js';
import { AppConfigService } from './config/app-config.service.js';

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule, { bufferLogs: true });
  const config = app.get(AppConfigService);
  const logger = new Logger('Bootstrap');

  app.useGlobalPipes(createValidationPipe());
  app.useGlobalFilters(new AllExceptionsFilter());
  app.enableCors({ origin: config.webOrigin, credentials: true });

  if (config.swaggerEnabled) {
    const document = SwaggerModule.createDocument(
      app,
      new DocumentBuilder()
        .setTitle('GeoAssets API')
        .setDescription('REST API for the GeoAssets platform.')
        .setVersion('1.0')
        .build(),
    );
    SwaggerModule.setup('docs', app, document);
    logger.log('Swagger UI enabled at /docs');
  }

  await app.listen(config.port, '0.0.0.0');
  logger.log(`API listening on port ${config.port}`);
}

void bootstrap();
