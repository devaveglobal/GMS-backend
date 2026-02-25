import { registerAs } from '@nestjs/config';

export const databaseConfig = registerAs('database', () => ({
  dbUrl: process.env.DATABASE_URL!,
  dbName: process.env.DATABASE_NAME!,
  
}));