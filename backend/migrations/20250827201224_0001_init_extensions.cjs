// backend/migrations/20250827202000_0001_init_extensions.cjs
/**
 * @param {import("knex").Knex} knex
 */
exports.up = async function (knex) {
    await knex.raw(`CREATE EXTENSION IF NOT EXISTS "pgcrypto";`);
  };
  
  /**
   * @param {import("knex").Knex} knex
   */
  exports.down = async function (knex) {
    await knex.raw(`DROP EXTENSION IF EXISTS "pgcrypto";`);
  };
  