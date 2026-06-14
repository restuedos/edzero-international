'use strict';

const bannersSeed = require('./data/banners');
const { seedLocalizedCollection } = require('./lib/helpers');

module.exports = {
  key: 'banners',
  async run(strapi) {
    return seedLocalizedCollection(strapi, 'api::banners.banner', bannersSeed, 'displayOrder');
  },
};
