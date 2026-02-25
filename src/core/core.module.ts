import { Global, Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { databaseConfig } from './config/database.config';
import { jwtConfig } from './config/jwt.config';
import { validateEnv } from './config/validator';
import { ConfigHelper } from './helper/config.helper';
import { appConfig } from './config/app.config';
import { DatabaseModule } from './database/typeorm.module';

@Global()
@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      validate: validateEnv,
      load: [jwtConfig, databaseConfig, appConfig],
    }),
    DatabaseModule,
  ],
  controllers: [],
  providers: [ConfigHelper],
  exports: [ConfigHelper],
})
export class CoreModule {}
