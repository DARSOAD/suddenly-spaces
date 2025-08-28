// backend/migrations/20250827202200_0003_create_properties.cjs
/**
 * @param {import("knex").Knex} knex
 */
exports.up = async function (knex) {
    await knex.schema.createTable('properties', (t) => {
      t.uuid('id').primary().defaultTo(knex.raw('gen_random_uuid()'));
      t.uuid('owner_id').notNullable().references('id').inTable('users').onDelete('CASCADE');
      t.text('title').notNullable();
      t.text('city').notNullable();
      t.text('address');
      t.integer('rent_price').notNullable();
      t.enu('contract_type', ['monthly', 'yearly']).notNullable();
      t.boolean('is_available').notNullable().defaultTo(true);
      t.jsonb('meta').notNullable().defaultTo('{}');
      t.timestamp('created_at', { useTz: true }).notNullable().defaultTo(knex.fn.now());
      t.timestamp('updated_at', { useTz: true }).notNullable().defaultTo(knex.fn.now());
    });
  
    // índices para mejorar filtros
    await knex.schema.alterTable('properties', (t) => {
      t.index(['city'], 'idx_properties_city');
      t.index(['rent_price'], 'idx_properties_price');
    });
  };
  
  /**
   * @param {import("knex").Knex} knex
   */
  exports.down = async function (knex) {
    await knex.schema.dropTableIfExists('properties');
  };
  