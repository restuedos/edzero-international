'use strict';

const statsSeed = require('./data/stats');
const { seedLocalizedCollection } = require('./lib/helpers');

module.exports = {
  key: 'stats',
  async run(strapi) {
    return seedLocalizedCollection(strapi, 'api::stats.stat', statsSeed, 'key');
  },
};
