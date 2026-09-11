'use strict';

const fs = require('fs');
const path = require('path');
const { ensureLocales } = require('./lib/locales');

function loadSeeders() {
  const dir = __dirname;

  return fs
    .readdirSync(dir)
    .filter((file) => /^\d{2}-.+\.js$/.test(file))
    .sort()
    .map((file) => require(path.join(dir, file)));
}

async function runSeeders(strapi) {
  await ensureLocales(strapi);

  const seeders = loadSeeders();
  const summary = {};

  for (const seeder of seeders) {
    summary[seeder.key] = await seeder.run(strapi);
  }

  return summary;
}

function logSeedSummary(summary) {
  console.log('EDZero seed summary (locales: id, en, ja):');

  const globalSettings = summary.globalSettings;
  console.log(`  Global settings: ${globalSettings ? 'created' : 'skipped'}`);

  for (const key of [
    'programs',
    'articles',
    'teams',
    'partners',
    'testimonials',
    'banners',
    'serviceSteps',
    'homeHighlights',
    'stats',
  ]) {
    console.log(`  ${key[0].toUpperCase()}${key.slice(1)}: ${summary[key] ?? 0} created`);
  }

  console.log(`  Public permissions: ${summary.publicPermissions ?? 0} created`);

  const roles = summary.roles ?? {};
  console.log(`  Role Content Admin: ${roles.contentAdmin ? 'created' : 'skipped'}`);
  console.log(`  Role Developer: ${roles.developer ? 'created' : 'skipped'}`);

  const adminUsers = summary.adminUsers ?? {};
  console.log(`  Admin Super Admin: ${adminUsers.superAdmin ?? 'skipped'}`);
  console.log(`  Admin Developer: ${adminUsers.developer ?? 'skipped'}`);
  console.log(`  Admin Content Admin: ${adminUsers.contentAdmin ?? 'skipped'}`);
}

module.exports = {
  runSeeders,
  logSeedSummary,
};
