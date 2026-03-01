import { Injectable } from '@nestjs/common';

@Injectable()
export class TemplateService {
  private baseTemplate(content: string): string {
    return `
      <!DOCTYPE html>
      <html>
        <head>
          <meta charset="utf-8">
          <style>
            body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
            .container { max-width: 600px; margin: 0 auto; padding: 20px; }
            .header { background: #4CAF50; color: white; padding: 20px; text-align: center; }
            .content { padding: 20px; background: #f9f9f9; }
            .footer { text-align: center; padding: 20px; font-size: 12px; color: #666; }
            .button { display: inline-block; padding: 10px 20px; background: #4CAF50; color: white; text-decoration: none; border-radius: 5px; }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="header">
              <h1>School Management System</h1>
            </div>
            <div class="content">
              ${content}
            </div>
            <div class="footer">
              <p>&copy; ${new Date().getFullYear()} SMS. All rights reserved.</p>
            </div>
          </div>
        </body>
      </html>
    `;
  }

  welcomeEmail(name: string): string {
    const content = `
      <h2>Welcome ${name}!</h2>
      <p>Your account has been created successfully.</p>
      <p>You can now login to your account.</p>
    `;
    return this.baseTemplate(content);
  }

  inviteEmail(name: string, email: string, password: string): string {
    const content = `
      <h2>Welcome to SMS, ${name}!</h2>
      <p>Your account has been created by an administrator.</p>
      <p><strong>Login Credentials:</strong></p>
      <p>Email: <strong>${email}</strong></p>
      <p>Password: <strong>${password}</strong></p>
      <p><em>Note: You will be required to change your password on first login.</em></p>
      <p>Please keep this information secure and do not share it with anyone.</p>
    `;
    return this.baseTemplate(content);
  }

  resetPasswordEmail(name: string, resetLink: string): string {
    const content = `
      <h2>Reset Your Password</h2>
      <p>Hi ${name},</p>
      <p>You requested to reset your password. Click the button below:</p>
      <p><a href="${resetLink}" class="button">Reset Password</a></p>
      <p>If you didn't request this, please ignore this email.</p>
    `;
    return this.baseTemplate(content);
  }

  changePasswordEmail(name: string): string {
    const content = `
      <h2>Password Changed</h2>
      <p>Hi ${name},</p>
      <p>Your password has been changed successfully.</p>
      <p>If you didn't make this change, please contact support immediately.</p>
    `;
    return this.baseTemplate(content);
  }

  accountSuspendedEmail(name: string, reason: string): string {
    const content = `
      <h2>Account Suspended</h2>
      <p>Hi ${name},</p>
      <p>Your account has been suspended.</p>
      <p><strong>Reason:</strong> ${reason}</p>
      <p>Please contact support for more information.</p>
    `;
    return this.baseTemplate(content);
  }
}
