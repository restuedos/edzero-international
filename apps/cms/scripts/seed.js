'use strict';

const { compileStrapi, createStrapi } = require('@strapi/core');
const { logSeedSummary, runSeeders } = require('../database/seeders');

async function main() {
  const appContext = await compileStrapi();
  const app = await createStrapi(appContext).load();

  try {
    const summary = await runSeeders(app);
    logSeedSummary(summary);
  } finally {
    await app.destroy();
  }
}

main().catch((error) => {
  console.error('Seed failed:', error);
  process.exit(1);
});
