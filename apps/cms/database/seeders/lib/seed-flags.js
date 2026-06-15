'use strict';

function shouldSeedAdminUsers() {
  return process.env.SEED_ADMIN_USERS !== 'false';
}

module.exports = {
  shouldSeedAdminUsers,
};
