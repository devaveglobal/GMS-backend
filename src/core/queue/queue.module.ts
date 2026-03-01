import { BullModule } from '@nestjs/bullmq';
import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { MailProcessor } from './mail.processor';
import { MailQueueService } from './mail-queue.service';
import { ConfigHelper } from '@core/helper/config.helper';

@Module({
  imports: [
    BullModule.forRootAsync({
      imports: [ConfigModule],
      useFactory: (configHelper: ConfigHelper) => {
        const redisUrl = configHelper.redisUrl;
        return {
          connection: {
            url: redisUrl,
            tls: redisUrl?.startsWith('rediss') ? {} : undefined,
          },
        };
      },
      inject: [ConfigHelper],
    }),
    BullModule.registerQueue({
      name: 'mail',
    }),
  ],
  providers: [MailProcessor, MailQueueService],
  exports: [MailQueueService],
})
export class QueueModule {}
