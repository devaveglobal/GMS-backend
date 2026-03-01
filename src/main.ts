import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { ValidationPipe } from '@nestjs/common';
import { GlobalExceptionsFilter } from './core/filters/global-exception.filter';
import { ResponseInterceptor } from './core/interceptor/response.interceptor';
import { SeedService } from './core/seed/seed.service';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  
  app.enableCors({
    origin: '*',
    methods: 'GET,HEAD,PUT,PATCH,POST,DELETE',
    credentials: true,
  });
  
  app.useGlobalPipes(new ValidationPipe());
  
  app.useGlobalFilters(new GlobalExceptionsFilter());

  app.useGlobalInterceptors(new ResponseInterceptor());

  // Run seeds
  const seedService = app.get(SeedService);
  await seedService.seed();

  const config = new DocumentBuilder()
    .setTitle('SMS - School Management System')
    .setDescription('The SMS API description')
    .setVersion('1.0')
    .addTag('sms')
    .addBearerAuth(
      {
        type: 'http',
        scheme: 'bearer',
        bearerFormat: 'JWT',
        name: 'JWT',
        description: 'Enter JWT token',
        in: 'header',
      },
      'JWT-auth',
    )
    .build();
    
  const documentFactory = () => SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('docs', app, documentFactory, {
    swaggerOptions: {
      persistAuthorization: true,
    },
  });

  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
