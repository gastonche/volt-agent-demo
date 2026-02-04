/**
 * Environment configuration with validation.
 * Use NODE_ENV and PORT from process.env; defaults for local dev.
 */
const NODE_ENV = process.env.NODE_ENV ?? 'development';
const PORT = parseInt(process.env.PORT ?? '3005', 10);

if (Number.isNaN(PORT) || PORT < 1 || PORT > 65535) {
  throw new Error(`Invalid PORT: ${process.env.PORT}. Must be 1-65535.`);
}

export const env = {
  NODE_ENV: NODE_ENV as 'development' | 'production' | 'test',
  PORT,
  isDevelopment: NODE_ENV === 'development',
  isProduction: NODE_ENV === 'production',
} as const;
