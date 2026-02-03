import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ConfigService } from '@nestjs/config';
import { SERVER_PORT } from './config/constance';


async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  const configService = app.get(ConfigService)
  const port = configService.getOrThrow(SERVER_PORT)
  await app.listen(process.env.PORT ?? port ) || 3000;
}
bootstrap();


