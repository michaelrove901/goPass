import dotenv from 'dotenv';

dotenv.config();

function required(value, name) {
  if (!value) {
    throw new Error(`Missing environment variable: ${name}`);
  }
  return value;
}

export const env = {
  nodeEnv: process.env.NODE_ENV || 'development',
  port: Number(process.env.PORT || 4000),
  corsOrigin: process.env.CORS_ORIGIN || 'http://localhost:5173',
  rateLimitWindowMs: Number(process.env.RATE_LIMIT_WINDOW_MS || 900000),
  rateLimitMaxRequests: Number(process.env.RATE_LIMIT_MAX_REQUESTS || 100),
  db: {
    host: required(process.env.DB_HOST, 'DB_HOST'),
    port: Number(process.env.DB_PORT || 5432),
    database: required(process.env.DB_NAME, 'DB_NAME'),
    user: required(process.env.DB_USER, 'DB_USER'),
    password: process.env.DB_PASSWORD || '',
    ssl: process.env.DB_SSL === 'true',
  },
};
