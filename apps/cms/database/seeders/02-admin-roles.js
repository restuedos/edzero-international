'use strict';

const { ensureEdzeroAdminRoles } = require('./lib/permissions');

module.exports = {
  key: 'roles',
  async run(strapi) {
    return ensureEdzeroAdminRoles(strapi);
  },
};
