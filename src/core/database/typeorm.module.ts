import { Global, Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigHelper } from '../helper/config.helper';

@Global()
@Module({
  imports: [
    TypeOrmModule.forRootAsync({
      inject: [ConfigHelper],
      useFactory: (config: ConfigHelper) => ({
        type: 'mongodb' as const,
        url: config.dbUrl,
        database: config.dbName,
        useUnifiedTopology: true,
        synchronize: true,
        autoLoadEntities: true,
        logger: 'formatted-console',
      }),
    }),
  ],
  exports: [TypeOrmModule],
})
export class DatabaseModule {}
