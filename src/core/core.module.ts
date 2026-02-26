import { Global, Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { databaseConfig } from './config/database.config';
import { jwtConfig } from './config/jwt.config';
import { validateEnv } from './config/validator';
import { ConfigHelper } from './helper/config.helper';
import { BcryptHelper } from './helper/bcrypt.helper';
import { appConfig } from './config/app.config';
import { DatabaseModule } from './database/typeorm.module';
import { PassportCoreModule } from './passport/passport-core.module';
import { SeedModule } from './seed/seed.module';

@Global()
@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      validate: validateEnv,
      load: [jwtConfig, databaseConfig, appConfig],
    }),
    DatabaseModule,
    PassportCoreModule,
    SeedModule,
  ],
  controllers: [],
  providers: [ConfigHelper, BcryptHelper],
  exports: [ConfigHelper, BcryptHelper],
})
export class CoreModule {}
