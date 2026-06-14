'use strict';

const globalSettingsSeed = require('./data/global-settings');
const { seedLocalizedSingleType } = require('./lib/helpers');

module.exports = {
  key: 'globalSettings',
  async run(strapi) {
    return seedLocalizedSingleType(strapi, 'api::global-setting.global-setting', globalSettingsSeed);
  },
};
