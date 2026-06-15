'use strict';

/**
 * Rename custom inquiry status column to avoid collision with Strapi document status in list view.
 */
module.exports = {
  async up(knex) {
    const hasTable = await knex.schema.hasTable('contact_inquiries');

    if (!hasTable) {
      return;
    }

    const hasStatus = await knex.schema.hasColumn('contact_inquiries', 'status');
    const hasInquiryStatus = await knex.schema.hasColumn('contact_inquiries', 'inquiry_status');

    if (hasStatus && !hasInquiryStatus) {
      await knex.schema.alterTable('contact_inquiries', (table) => {
        table.renameColumn('status', 'inquiry_status');
      });
    }
  },

  async down(knex) {
    const hasTable = await knex.schema.hasTable('contact_inquiries');

    if (!hasTable) {
      return;
    }

    const hasStatus = await knex.schema.hasColumn('contact_inquiries', 'status');
    const hasInquiryStatus = await knex.schema.hasColumn('contact_inquiries', 'inquiry_status');

    if (hasInquiryStatus && !hasStatus) {
      await knex.schema.alterTable('contact_inquiries', (table) => {
        table.renameColumn('inquiry_status', 'status');
      });
    }
  },
};
