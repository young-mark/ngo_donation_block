const path = require('path')
const defaultConfig = require('@wordpress/scripts/config/webpack.config');

module.exports = {
  ...defaultConfig,
  resolve: {
    ...defaultConfig.resolve,
    alias: {
      ...defaultConfig.resolve.alias,
      '@data': path.resolve(__dirname, 'src/ngo-donation-block/data'),
      '@styles': path.resolve(__dirname, 'src/ngo-donation-block/styles'),
      '@defs': path.resolve(__dirname, 'src/ngo-donation-block/defs'),
      '@components': path.resolve(__dirname, 'src/ngo-donation-block/components')
    },
  },
};
