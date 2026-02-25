import { envSchema } from './schema';

export function validateEnv(config: Record<string, unknown>) {
  try {
    return envSchema.validateSync(config, {
      abortEarly: false, // show all errors
      stripUnknown: true, // remove unknown keys
    });
  } catch (error) {
    throw new Error(
      'Environment validation error:\n' + error.errors.join('\n'),
    );
  }
}
