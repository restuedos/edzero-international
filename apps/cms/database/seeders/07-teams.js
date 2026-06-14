'use strict';

const teamsSeed = require('./data/teams');
const { seedLocalizedCollection } = require('./lib/helpers');

module.exports = {
  key: 'teams',
  async run(strapi) {
    return seedLocalizedCollection(strapi, 'api::teams.team', teamsSeed, 'name');
  },
};
