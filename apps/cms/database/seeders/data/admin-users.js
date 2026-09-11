'use strict';

const { ROLE_CODES } = require('../lib/constants');

module.exports = [
  {
    key: 'superAdmin',
    roleCode: ROLE_CODES.SUPER_ADMIN,
    emailEnv: 'SEED_SUPER_ADMIN_EMAIL',
    passwordEnv: 'SEED_SUPER_ADMIN_PASSWORD',
    defaultEmail: 'superadmin@edzero.co.id',
    defaultPassword: 'change-me',
    firstname: 'Super',
    lastname: 'Admin',
  },
  {
    key: 'developer',
    roleCode: ROLE_CODES.DEVELOPER,
    emailEnv: 'SEED_DEVELOPER_EMAIL',
    passwordEnv: 'SEED_DEVELOPER_PASSWORD',
    defaultEmail: 'developer@edzero.co.id',
    defaultPassword: 'change-me',
    firstname: 'EDZero',
    lastname: 'Developer',
  },
  {
    key: 'contentAdmin',
    roleCode: ROLE_CODES.CONTENT_ADMIN,
    emailEnv: 'SEED_CONTENT_ADMIN_EMAIL',
    passwordEnv: 'SEED_CONTENT_ADMIN_PASSWORD',
    defaultEmail: 'admin@edzero.co.id',
    defaultPassword: 'change-me',
    firstname: 'Content',
    lastname: 'Admin',
  },
];
