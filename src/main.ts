import { NestFactory } from '@nestjs/core';
// import { AppModule } from './app.module';
import { AuthModule } from './auth/auth.module';
import { Logger } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create(AuthModule);
  const logger = new Logger('Bootstrap');
  await app.listen(process.env.PORT ?? 3000);
  logger.log(`🚀 Server corriendo en http://localhost:3000`);
}
bootstrap();
