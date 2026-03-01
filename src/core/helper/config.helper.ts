import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class ConfigHelper {
  constructor(private readonly configService: ConfigService) {}

  get jwtSecret(): string {
    return this.configService.get<string>('jwt.secret')!;
  }

  get jwtExpiration(): string {
    return this.configService.get<string>('jwt.expiration')!;
  }

  get dbUrl(): string {
    return this.configService.get<string>('database.dbUrl')!;
  }
  
  get dbName(): string {
    return this.configService.get<string>('database.dbName')!;
  }

  get mailHost(): string {
    return this.configService.get<string>('mail.host')!;
  }

  get mailPort(): number {
    return this.configService.get<number>('mail.port')!;
  }

  get mailSecure(): boolean {
    return this.configService.get<boolean>('mail.secure')!;
  }

  get mailUser(): string {
    return this.configService.get<string>('mail.user')!;
  }

  get mailPassword(): string {
    return this.configService.get<string>('mail.password')!;
  }

  get mailFrom(): string {
    return this.configService.get<string>('mail.from')!;
  }

  get redisUrl(): string {
    return this.configService.get<string>('REDIS_URL')!;
  }
}