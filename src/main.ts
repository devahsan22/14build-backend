import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';
import { ResponseInterceptor } from './interceptors/response.interceptor';
import * as cookieParser from 'cookie-parser';
import helmet from 'helmet';
// Enable hot module replacement
declare const module: any;

// bootstrapping app
async function bootstrap() {
  
  const app = await NestFactory.create(AppModule);
  app.use(helmet()); // Enable cookie-parser
  app.use(cookieParser()); //  specified origins
  app.enableCors({
    origin: ['http://localhost:3001', 'http://localhost:3000'], // List of allowed origins
    methods: 'GET,HEAD,PUT,PATCH,POST,DELETE', // Allowed HTTP methods
    allowedHeaders: 'Content-Type, Authorization', // Allowed headers
    credentials: true, // If cookies or other credentials need to be sent
  }); // Apply global validation pipe to handle input validation
  app.useGlobalPipes(new ValidationPipe());// Apply global interceptor for handling responses
  app.useGlobalInterceptors(new ResponseInterceptor());// Set a global route prefix
  app.setGlobalPrefix('api');

  await app.listen(process.env.PORT ?? 3000);// Hot module replacement setup for development
  if (module.hot) {
    module.hot.accept();
    module.hot.dispose(() => app.close());
  }// Log the application's URL
  console.log(`Application is running on: ${await app.getUrl()}/api`);
}
bootstrap();
