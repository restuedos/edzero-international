import type { Core } from '@strapi/strapi';
import { ensureFrontendApiToken } from './bootstrap/frontend-api-token';
import { ensureSeededAdminUsers } from './bootstrap/admin-users';
import { cleanupDefaultAdminRoles } from './bootstrap/cleanup-default-admin-roles';
import { ensureFrontendRevalidationWebhook } from './bootstrap/frontend-revalidation-webhook';
import { localizeApiRoles } from './bootstrap/localize-api-roles';
import { localizeEmailTemplates } from './bootstrap/localize-email-templates';
import { ensureLocales } from './bootstrap/locales';

type SeedSummary = Record<string, unknown>;

type SeedersModule = {
  runSeeders: (strapi: Core.Strapi) => Promise<SeedSummary>;
  logSeedSummary: (summary: SeedSummary) => void;
};

function loadSeeders(): SeedersModule {
  // Seeders live beside migrations in database/seeders (plain JS, not compiled to dist).
  // eslint-disable-next-line @typescript-eslint/no-require-imports
  return require('../../database/seeders');
}

function shouldRunSeeds() {
  return process.env.SEED_DATA !== 'false';
}

export default {
  register() {},

  async bootstrap({ strapi }: { strapi: Core.Strapi }) {
    try {
      await ensureLocales(strapi);
    } catch (error) {
      strapi.log.warn('[i18n] Could not initialize locales.');
      strapi.log.warn(error);
    }

    try {
      await ensureSeededAdminUsers(strapi);
    } catch (error) {
      strapi.log.error('Admin user seed failed — CMS cannot start without an admin when SEED_ADMIN_USERS=true.');
      throw error;
    }

    try {
      await ensureFrontendApiToken(strapi);
    } catch (error) {
      strapi.log.warn('[api-token] Could not configure the frontend API token.');
      strapi.log.warn(error);
    }

    try {
      await ensureFrontendRevalidationWebhook(strapi);
    } catch (error) {
      strapi.log.warn('[revalidation] Could not configure frontend revalidation webhook.');
      strapi.log.warn(error);
    }

    try {
      await cleanupDefaultAdminRoles(strapi);
    } catch (error) {
      strapi.log.warn('[admin] Could not remove unused default admin roles.');
      strapi.log.warn(error);
    }

    try {
      await localizeApiRoles(strapi);
    } catch (error) {
      strapi.log.warn('[users-permissions] Could not localize API roles.');
      strapi.log.warn(error);
    }

    try {
      await localizeEmailTemplates(strapi);
    } catch (error) {
      strapi.log.warn('[users-permissions] Could not localize email templates.');
      strapi.log.warn(error);
    }

    if (!shouldRunSeeds()) {
      return;
    }

    const { runSeeders, logSeedSummary } = loadSeeders();

    try {
      const summary = await runSeeders(strapi);
      if (process.env.NODE_ENV !== 'production') {
        logSeedSummary(summary);
      } else {
        strapi.log.info('Database seed completed successfully.');
      }
    } catch (error) {
      strapi.log.warn('Database seed failed — CMS will continue starting.');
      strapi.log.warn(error);
    }
  },
};
