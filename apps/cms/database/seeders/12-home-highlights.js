'use strict';

const homeHighlightsSeed = require('./data/home-highlights');
const { seedLocalizedCollection } = require('./lib/helpers');

module.exports = {
  key: 'homeHighlights',
  async run(strapi) {
    return seedLocalizedCollection(
      strapi,
      'api::home-highlights.home-highlight',
      homeHighlightsSeed,
      'key',
    );
  },
};
