import knex, { Knex } from 'knex';
import knexConfig from './knexConfig';

export const db: Knex = knex(knexConfig as Knex.Config);

export async function connectDB() {
  await db.raw('select 1'); // sanity check
  console.log('[DB] Connected');
}
