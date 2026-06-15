'use strict';

const CATEGORY_KEY_MAP = {
  Berita: 'berita',
  Kegiatan: 'kegiatan',
  Program: 'program',
  Tips: 'tips',
  Pengumuman: 'pengumuman',
};

/**
 * Single canonical article category slug (non-localized).
 * Removes redundant localized category label column.
 */
module.exports = {
  async up(knex) {
    const hasCategoryKey = await knex.schema.hasColumn('articles', 'category_key');

    if (!hasCategoryKey) {
      return;
    }

    for (const [legacy, slug] of Object.entries(CATEGORY_KEY_MAP)) {
      await knex('articles').where('category_key', legacy).update({ category_key: slug });
    }

    if (await knex.schema.hasColumn('articles', 'category')) {
      await knex.schema.alterTable('articles', (table) => {
        table.dropColumn('category');
      });
    }

    await knex.schema.alterTable('articles', (table) => {
      table.renameColumn('category_key', 'category');
    });
  },

  async down() {
    // Non-reversible without restoring the redundant localized label column.
  },
};
