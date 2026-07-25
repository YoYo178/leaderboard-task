import z from 'zod';

export const NODE_ENVS = {
  DEVELOPMENT: 'development',
  PRODUCTION: 'production',
  TEST: 'test',
} as const;

const envSchema = z.object({
  NODE_ENV: z.enum(Object.values(NODE_ENVS)).default('development'),

  PORT: z.coerce.number().default(3000),
  FRONTEND_ORIGIN: z.string(),

  MONGODB_URI: z.string(),
  DISABLE_HELMET: z.coerce.boolean(),
});

const ENV = envSchema.parse(process.env);

export default ENV;
