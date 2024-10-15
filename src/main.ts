import { Logger, ValidationPipe } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ConfigService } from '@nestjs/config';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  const configService = app.get(ConfigService);
  app.enableCors();
  app.useGlobalPipes(new ValidationPipe());
  const port = configService.get<number>('PORT')
  await app.listen(port, () => {
    Logger.log(`Listening on Port http://localhost:${process.env.PORT}`, "Server");
  })

}
bootstrap();
