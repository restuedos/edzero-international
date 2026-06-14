'use strict';

const testimonialsSeed = require('./data/testimonials');
const { seedLocalizedCollection } = require('./lib/helpers');

module.exports = {
  key: 'testimonials',
  async run(strapi) {
    return seedLocalizedCollection(strapi, 'api::testimonials.testimonial', testimonialsSeed, 'name');
  },
};
