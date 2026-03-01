import { Global, Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { databaseConfig } from './config/database.config';
import { jwtConfig } from './config/jwt.config';
import { mailConfig } from './config/mail.config';
import { validateEnv } from './config/validator';
import { ConfigHelper } from './helper/config.helper';
import { BcryptHelper } from './helper/bcrypt.helper';
import { appConfig } from './config/app.config';
import { DatabaseModule } from './database/typeorm.module';
import { PassportCoreModule } from './passport/passport-core.module';
import { SeedModule } from './seed/seed.module';
import { MailModule } from './mail/mail.module';
import { QueueModule } from './queue/queue.module';

@Global()
@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      validate: validateEnv,
      load: [jwtConfig, databaseConfig, appConfig, mailConfig],
    }),
    DatabaseModule,
    PassportCoreModule,
    SeedModule,
    MailModule,
    QueueModule,
  ],
  controllers: [],
  providers: [ConfigHelper, BcryptHelper],
  exports: [ConfigHelper, BcryptHelper, MailModule, QueueModule],
})
export class CoreModule {}