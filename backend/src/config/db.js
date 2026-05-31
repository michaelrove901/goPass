import pg from 'pg';
import { env } from './env.js';

const { Pool } = pg;

const poolConfig = {
  host: env.db.host,
  port: env.db.port,
  database: env.db.database,
  user: env.db.user,
  ssl: env.db.ssl ? { rejectUnauthorized: false } : false,
};

// For local Docker with trust auth, omit password entirely.
if (env.db.password) {
  poolConfig.password = env.db.password;
}

export const pool = new Pool(poolConfig);
