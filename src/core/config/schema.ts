import * as yup from 'yup';

export const envSchema = yup.object({

  PORT: yup.number().default(3000).required(),

  DATABASE_URL: yup.string().required(),
  DATABASE_NAME: yup.string().required(),

  JWT_SECRET: yup.string().min(8).required(),
  JWT_EXPIRATION: yup.string().default('7d').required(),

  MAIL_HOST: yup.string().required(),
  MAIL_PORT: yup.number().default(587).required(),
  MAIL_SECURE: yup.boolean().default(false).required(),
  MAIL_USER: yup.string().required(),
  MAIL_PASSWORD: yup.string().required(),
  MAIL_FROM: yup.string().required(),

  REDIS_URL: yup.string().required(),
}); 