// backend/migrations/20250827201247_0002_create_users.cjs
/**
 * @param {import("knex").Knex} knex
 */
exports.up = async function (knex) {
    await knex.schema.createTable('users', (t) => {
      t.uuid('id').primary().defaultTo(knex.raw('gen_random_uuid()'));
      t.text('email').notNullable().unique();
      t.text('password'); // opcional
      t.enu('role', ['landlord', 'tenant', 'admin']).notNullable().defaultTo('landlord');
      t.timestamp('created_at', { useTz: true }).notNullable().defaultTo(knex.fn.now());
    });
  };
  
  /**
   * @param {import("knex").Knex} knex
   */
  exports.down = async function (knex) {
    await knex.schema.dropTableIfExists('users');
  };
  