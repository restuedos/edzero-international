'use strict';

const partnersSeed = require('./data/partners');
const { seedLocalizedCollection } = require('./lib/helpers');

module.exports = {
  key: 'partners',
  async run(strapi) {
    return seedLocalizedCollection(strapi, 'api::partners.partner', partnersSeed, 'name');
  },
};
