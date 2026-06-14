'use strict';

const { configurePublicPermissions } = require('./lib/permissions');

module.exports = {
  key: 'publicPermissions',
  async run(strapi) {
    return configurePublicPermissions(strapi);
  },
};
