import * as yup from 'yup';

export const envSchema = yup.object({

  PORT: yup.number().default(3000).required(),

  DATABASE_URL: yup.string().required(),
  DATABASE_NAME: yup.string().required(),

  JWT_SECRET: yup.string().min(8).required(),
  JWT_EXPIRATION: yup.string().default('7d').required(),
}); 