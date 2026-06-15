import path from 'path';
import type { Core } from '@strapi/strapi';

type SeederModule = {
  key: string;
  run: (strapi: Core.Strapi) => Promise<Record<string, string>>;
};

export function shouldSeedAdminUsers() {
  // eslint-disable-next-line @typescript-eslint/no-require-imports
  const { shouldSeedAdminUsers: check } = require(path.join(
    process.cwd(),
    'database',
    'seeders',
    'lib',
    'seed-flags.js',
  ));

  return check();
}

function loadSeeder(filename: string): SeederModule {
  // Seeders are plain JS beside database/migrations (not compiled to dist).
  // eslint-disable-next-line @typescript-eslint/no-require-imports
  return require(path.join(process.cwd(), 'database', 'seeders', filename));
}

/**
 * Create seeded admin accounts before the admin panel is opened when
 * SEED_ADMIN_USERS=true. Skips when any admin user already exists so Strapi
 * shows login instead of first-admin registration.
 */
export async function ensureSeededAdminUsers(strapi: Core.Strapi) {
  if (!shouldSeedAdminUsers()) {
    return;
  }

  const userService = strapi.admin.services.user;

  if (await userService.exists()) {
    strapi.log.info('[seed] Admin user(s) already exist — skipping first-admin seed.');
    return;
  }

  const rolesSeeder = loadSeeder('02-admin-roles');
  const adminUsersSeeder = loadSeeder('03-admin-users');

  await rolesSeeder.run(strapi);
  const summary = await adminUsersSeeder.run(strapi);

  if (!(await userService.exists())) {
    throw new Error(
      'SEED_ADMIN_USERS=true but no admin user was created. Check SEED_*_EMAIL/PASSWORD env vars.',
    );
  }

  strapi.log.info(
    `[seed] Admin users ready (superAdmin: ${summary.superAdmin ?? 'skipped'}).`,
  );
}
