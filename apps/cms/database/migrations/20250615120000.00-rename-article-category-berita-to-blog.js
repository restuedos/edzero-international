'use strict';

/** Rename legacy `berita` category slug to `blog`. */
module.exports = {
  async up(knex) {
    const hasCategory = await knex.schema.hasColumn('articles', 'category');

    if (!hasCategory) {
      return;
    }

    await knex('articles').where({ category: 'berita' }).update({ category: 'blog' });
  },

  async down(knex) {
    const hasCategory = await knex.schema.hasColumn('articles', 'category');

    if (!hasCategory) {
      return;
    }

    await knex('articles').where({ category: 'blog' }).update({ category: 'berita' });
  },
};
