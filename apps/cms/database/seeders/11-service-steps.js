'use strict';

const serviceStepsSeed = require('./data/service-steps');
const { seedLocalizedCollection } = require('./lib/helpers');

module.exports = {
  key: 'serviceSteps',
  async run(strapi) {
    return seedLocalizedCollection(
      strapi,
      'api::service-steps.service-step',
      serviceStepsSeed,
      'key',
    );
  },
};
