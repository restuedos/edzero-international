'use strict';

const articlesSeed = require('./data/articles');
const { seedLocalizedCollection } = require('./lib/helpers');

module.exports = {
  key: 'articles',
  async run(strapi) {
    return seedLocalizedCollection(strapi, 'api::articles.article', articlesSeed, 'slug');
  },
};
