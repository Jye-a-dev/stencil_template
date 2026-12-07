import { Env } from '@stencil/core';
import { z } from 'zod';

const envSchema = z.object({
  VITE_APP_URL: z.url().default('http://localhost:5000'),
  VITE_API_BASE_URL: z.url().default('http://localhost:8000/api'),
});

export type AppEnv = z.infer<typeof envSchema>;

function parseRuntimeEnv(): AppEnv {
  const parsed = envSchema.safeParse({
    VITE_APP_URL: Env.VITE_APP_URL,
    VITE_API_BASE_URL: Env.VITE_API_BASE_URL,
  });

  if (!parsed.success) {
    const details = parsed.error.issues
      .map((issue) => `${issue.path.join('.')}: ${issue.message}`)
      .join('; ');
    throw new Error(`Invalid environment configuration: ${details}`);
  }

  return parsed.data;
}

export const env: AppEnv = parseRuntimeEnv();
