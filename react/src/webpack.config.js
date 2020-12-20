import * as googleAnalytics from 'workbox-google-analytics';
googleAnalytics.initialize();


// Inside of webpack.config.js:
const { GenerateSW } = require('workbox-webpack-plugin');

module.exports = {
  // Other webpack config...
  plugins: [
    // Other plugins...
    new GenerateSW({
      cacheId: 'StandoffCase',
      skipWaiting: true
    })
  ]
};