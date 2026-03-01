import { InjectQueue } from '@nestjs/bullmq';
import { Injectable, Logger } from '@nestjs/common';
import { Queue } from 'bullmq';
import { MailJob } from './mail.processor';

@Injectable()
export class MailQueueService {
  private readonly logger = new Logger(MailQueueService.name);

  constructor(@InjectQueue('mail') private mailQueue: Queue<MailJob>) {}

  async sendMail(to: string, subject: string, html: string): Promise<void> {
    await this.mailQueue.add('send-email', { to, subject, html });
    this.logger.log(`Email queued: ${subject} to ${to}`);
  }
}
