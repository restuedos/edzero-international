'use strict';

const { ensureIjefAdminRoles } = require('./lib/permissions');

module.exports = {
  key: 'roles',
  async run(strapi) {
    return ensureIjefAdminRoles(strapi);
  },
};
