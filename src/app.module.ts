import {
  MiddlewareConsumer,
  Module,
  NestModule,
  RequestMethod,
} from '@nestjs/common';

import { UsersModule } from './modules/users/users.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule } from '@nestjs/config';
import { ServeStaticModule } from '@nestjs/serve-static';
import { join } from 'path';
import { AuthModule } from './modules/auth/auth.module';
import { AppLoggerMiddleware } from './utils/config/middleware';
import { NodeEnv } from './utils/enums/enum';

@Module({
  imports: [
    ConfigModule.forRoot({
      envFilePath:
        process.env.NODE_ENV === 'production'
          ? '.env'
          : `.${process.env.NODE_ENV}.env`,
      isGlobal: true,
    }),
    ServeStaticModule.forRoot({
      rootPath: join(__dirname, '..', 'uploads'),
      serveRoot: '/uploads',
    }),
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: process.env.POSTGRES_HOST || 'localhost',
      port: parseInt(process.env.POSTGRES_PORT, 10) || 5432,
      username: process.env.POSTGRES_USER || 'postgres',
      password: process.env.POSTGRES_PASSWORD || 'localdbpg!!!345',
      database: process.env.POSTGRES_DB || 'brain_builder',
      // entities: [User, AnotherEntity], // Register your entities here
      synchronize: true, // Sync DB schema to match entities, useful for dev environments
      autoLoadEntities: false,
    }),
    AuthModule,
    UsersModule,
  ],
  controllers: [],
  providers: [AppLoggerMiddleware],
})
export class AppModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    if (
      process.env.NODE_ENV === NodeEnv.DEVELOPMENT ||
      process.env.NODE_ENV === NodeEnv.PRODUCTION
    ) {
      consumer
        .apply(AppLoggerMiddleware)
        .forRoutes({ path: '*', method: RequestMethod.ALL });
    }
  }
}
