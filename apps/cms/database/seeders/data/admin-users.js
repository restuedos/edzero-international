'use strict';

const { ROLE_CODES } = require('../lib/constants');

module.exports = [
  {
    key: 'superAdmin',
    roleCode: ROLE_CODES.SUPER_ADMIN,
    emailEnv: 'SEED_SUPER_ADMIN_EMAIL',
    passwordEnv: 'SEED_SUPER_ADMIN_PASSWORD',
    defaultEmail: 'superadmin@ijefcorp.id',
    defaultPassword: 'IjefSuper1!',
    firstname: 'Super',
    lastname: 'Admin',
  },
  {
    key: 'developer',
    roleCode: ROLE_CODES.DEVELOPER,
    emailEnv: 'SEED_DEVELOPER_EMAIL',
    passwordEnv: 'SEED_DEVELOPER_PASSWORD',
    defaultEmail: 'developer@ijefcorp.id',
    defaultPassword: 'IjefDev1!',
    firstname: 'IJEF',
    lastname: 'Developer',
  },
  {
    key: 'contentAdmin',
    roleCode: ROLE_CODES.CONTENT_ADMIN,
    emailEnv: 'SEED_CONTENT_ADMIN_EMAIL',
    passwordEnv: 'SEED_CONTENT_ADMIN_PASSWORD',
    defaultEmail: 'admin@ijefcorp.id',
    defaultPassword: 'IjefAdmin1!',
    firstname: 'Content',
    lastname: 'Admin',
  },
];
