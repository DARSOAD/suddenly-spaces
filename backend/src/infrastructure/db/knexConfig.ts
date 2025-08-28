import type { Knex } from 'knex';
import 'dotenv/config';

// Narrowing: 
const { DATABASE_URL } = process.env;
if (!DATABASE_URL) {
  throw new Error('[ENV] DATABASE_URL is required (e.g. postgres://app:app@localhost:5432/suddenlyspaces)');
}

const knexConfig: Knex.Config = {
  client: 'pg',
  connection: DATABASE_URL, // 
  migrations: { directory: './migrations', tableName: 'knex_migrations' },
  seeds: { directory: './seeds' },
  pool: { min: 2, max: 10 }
};

export default knexConfig;
