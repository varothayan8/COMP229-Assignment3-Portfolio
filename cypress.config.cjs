const { defineConfig } = require('cypress');

module.exports = defineConfig({
  video: true,
  screenshotOnRunFailure: true,
  e2e: {
    supportFile: false,
    baseUrl: process.env.PORTFOLIO_URL || 'http://localhost:3000',
    specPattern: 'cypress/e2e/**/*.cy.js',
    defaultCommandTimeout: 15000,
    pageLoadTimeout: 120000,
  },
});