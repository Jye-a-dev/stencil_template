import { existsSync, readFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
export const ROOT_DIR = resolve(__dirname, '..');

/**
 * Parses key-value pairs from the project's `.env` file without mutating `process.env`.
 * @returns {Record<string, string>}
 */
export function parseDotEnv() {
  const envPath = resolve(ROOT_DIR, '.env');
  if (!existsSync(envPath)) {
    return {};
  }

  const result = {};
  const content = readFileSync(envPath, 'utf8');
  for (const rawLine of content.split(/\r?\n/)) {
    const line = rawLine.trim();
    if (!line || line.startsWith('#')) {
      continue;
    }

    const eqIndex = line.indexOf('=');
    if (eqIndex <= 0) {
      continue;
    }

    const key = line.slice(0, eqIndex).trim();
    let value = line.slice(eqIndex + 1).trim();
    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1);
    }
    result[key] = value;
  }

  return result;
}

/**
 * Loads merged environment variables with `process.env` taking precedence over `.env`.
 * @returns {Record<string, string | undefined>}
 */
export function loadEnv() {
  const fileEnv = parseDotEnv();
  return {
    ...fileEnv,
    ...Object.fromEntries(Object.entries(process.env).filter(([, v]) => v !== undefined)),
  };
}

/**
 * Resolves the active server port using precedence: `process.env.PORT > .env PORT > 5000`.
 * @returns {number}
 */
export function resolvePort() {
  const fileEnv = parseDotEnv();
  const candidate = process.env.PORT ?? fileEnv.PORT ?? '5000';
  const parsed = Number.parseInt(candidate, 10);
  if (!Number.isInteger(parsed) || parsed <= 0 || parsed > 65535) {
    throw new Error(`Invalid PORT value: "${candidate}". Expected an integer between 1 and 65535.`);
  }
  return parsed;
}
