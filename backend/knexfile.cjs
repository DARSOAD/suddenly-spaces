// backend/knexfile.cjs
require('dotenv/config');
/** @type {import('knex').Knex.Config} */
const config = {
  client: 'pg',
  connection: process.env.DATABASE_URL,
  migrations: { directory: './migrations', tableName: 'knex_migrations' },
  seeds: { directory: './seeds' },
  pool: { min: 2, max: 10 }
};
module.exports = config;
