'use strict';

const adminUserSeeds = require('./data/admin-users');
const { ROLE_CODES } = require('./lib/constants');
const { shouldSeedAdminUsers } = require('./lib/seed-flags');

function resolveCredential(envKey, fallback) {
  const value = process.env[envKey]?.trim();
  return value && value.length > 0 ? value : fallback;
}

module.exports = {
  key: 'adminUsers',
  async run(strapi) {
    const result = {
      superAdmin: 'skipped',
      developer: 'skipped',
      contentAdmin: 'skipped',
    };

    if (!shouldSeedAdminUsers()) {
      return result;
    }

    const userService = strapi.admin.services.user;

    if (await userService.exists()) {
      return result;
    }

    const roleService = strapi.admin.services.role;

    for (const seed of adminUserSeeds) {
      const email = resolveCredential(seed.emailEnv, seed.defaultEmail).toLowerCase();
      const password = resolveCredential(seed.passwordEnv, seed.defaultPassword);

      const existingUser = await userService.findOneByEmail(email);
      if (existingUser) {
        continue;
      }

      const role =
        seed.roleCode === ROLE_CODES.SUPER_ADMIN
          ? await roleService.getSuperAdmin()
          : await roleService.findOne({ code: seed.roleCode });

      if (!role) {
        throw new Error(`Admin role "${seed.roleCode}" not found. Run admin role seeder first.`);
      }

      await userService.create({
        email,
        username: seed.username,
        password,
        firstname: seed.firstname,
        lastname: seed.lastname,
        isActive: true,
        registrationToken: null,
        preferedLanguage: 'id',
        roles: [role.id],
      });

      result[seed.key] = 'created';
    }

    return result;
  },
};
