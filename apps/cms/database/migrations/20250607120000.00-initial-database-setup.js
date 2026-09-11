'use strict';

/**
 * Initial database setup for EDZero International CMS.
 * Tracks schema baseline and optional PostgreSQL extensions.
 */
module.exports = {
  async up(knex) {
    const client = knex.client.config.client;

    if (client === 'pg' || client === 'postgresql') {
      await knex.raw('CREATE EXTENSION IF NOT EXISTS "pg_trgm"');
    }

    const hasMetaTable = await knex.schema.hasTable('edzero_schema_meta');

    if (!hasMetaTable) {
      await knex.schema.createTable('edzero_schema_meta', (table) => {
        table.increments('id').primary();
        table.string('version', 32).notNullable();
        table.text('description');
        table.timestamp('applied_at').defaultTo(knex.fn.now());
      });

      await knex('edzero_schema_meta').insert({
        version: '2025.06.07',
        description: 'Initial EDZero International CMS schema baseline',
      });
    }
  },

  async down(knex) {
    await knex.schema.dropTableIfExists('edzero_schema_meta');
  },
};
