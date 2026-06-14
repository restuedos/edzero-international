'use strict';

const programsSeed = require('./data/programs');
const { seedLocalizedCollection } = require('./lib/helpers');

module.exports = {
  key: 'programs',
  async run(strapi) {
    return seedLocalizedCollection(strapi, 'api::programs.program', programsSeed, 'slug');
  },
};
