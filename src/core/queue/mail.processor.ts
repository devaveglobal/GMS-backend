import { Processor, WorkerHost } from '@nestjs/bullmq';
import { Logger } from '@nestjs/common';
import { Job } from 'bullmq';
import { MailService } from '../mail/mail.service';

export interface MailJob {
  to: string;
  subject: string;
  html: string;
}

@Processor('mail')
export class MailProcessor extends WorkerHost {
  private readonly logger = new Logger(MailProcessor.name);

  constructor(private readonly mailService: MailService) {
    super();
  }

  async process(job: Job<MailJob>): Promise<void> {
    const { to, subject, html } = job.data;
    this.logger.log(`Processing email job ${job.id}: ${subject} to ${to}`);
    await this.mailService.sendMail(to, subject, html);
    this.logger.log(`Email sent successfully: ${subject} to ${to}`);
  }
}
