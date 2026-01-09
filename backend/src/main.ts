import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Enable CORS so frontend can access backend
  app.enableCors({
    origin: 'http://localhost:3001', // your React frontend URL
    credentials: true, // optional if you send cookies
  });

  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
