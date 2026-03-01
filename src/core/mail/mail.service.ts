import { Injectable } from '@nestjs/common';
import * as nodemailer from 'nodemailer';
import { ConfigHelper } from '../helper/config.helper';

@Injectable()
export class MailService {
  private transporter: nodemailer.Transporter;

  constructor(private readonly config: ConfigHelper) {
    this.transporter = nodemailer.createTransport({
      host: this.config.mailHost,
      port: this.config.mailPort,
      secure: this.config.mailSecure,
      auth: {
        user: this.config.mailUser,
        pass: this.config.mailPassword,
      },
    });
  }

  async sendMail(to: string, subject: string, html: string): Promise<void> {
    await this.transporter.sendMail({
      from: this.config.mailFrom,
      to,
      subject,
      html,
    });
  }
}
