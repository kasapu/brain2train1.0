import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule, {
    cors: true,
  });

  // Global validation pipe
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      transform: true,
      forbidNonWhitelisted: true,
      transformOptions: {
        enableImplicitConversion: true,
      },
    }),
  );

  // API prefix
  app.setGlobalPrefix('api/v1');

  // Swagger documentation
  const config = new DocumentBuilder()
    .setTitle('Enterprise Consulting Platform API')
    .setDescription(
      'Comprehensive API for business assessments, analytics, and consulting services',
    )
    .setVersion('1.0')
    .addBearerAuth()
    .addTag('Authentication', 'User authentication and authorization')
    .addTag('Users', 'User management')
    .addTag('Organizations', 'Client organization management')
    .addTag('Projects', 'Consulting project management')
    .addTag('Assessments', 'Assessment framework and execution')
    .addTag('Reports', 'Report generation and analytics')
    .addTag('Dashboard', 'Dashboard and KPIs')
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api/docs', app, document);

  const port = process.env.PORT || 3000;
  await app.listen(port);

  console.log(`
    ╔═══════════════════════════════════════════════════════════╗
    ║   Enterprise Consulting Platform - API Server             ║
    ║   Version: 1.0.0                                          ║
    ║   Environment: ${process.env.NODE_ENV || 'development'}
    ║   Server running on: http://localhost:${port}             ║
    ║   API Documentation: http://localhost:${port}/api/docs    ║
    ╚═══════════════════════════════════════════════════════════╝
  `);
}

bootstrap();
