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
}