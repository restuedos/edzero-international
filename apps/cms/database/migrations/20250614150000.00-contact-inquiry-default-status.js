'use strict';

const DEFAULT_STATUS = 'baru';

/**
 * Backfill contact inquiry rows missing status so the admin dropdown shows the default.
 */
module.exports = {
  async up(knex) {
    const hasTable = await knex.schema.hasTable('contact_inquiries');

    if (!hasTable) {
      return;
    }

    const hasStatus = await knex.schema.hasColumn('contact_inquiries', 'status');

    if (!hasStatus) {
      return;
    }

    await knex('contact_inquiries')
      .whereNull('status')
      .orWhere('status', '')
      .update({ status: DEFAULT_STATUS });
  },

  async down() {
    // Non-reversible: prior null/empty values cannot be restored.
  },
};
