const { defineConfig } = require("cypress");

module.exports = defineConfig({
  video: true,
  videoUploadOnPasses: true,

  e2e: {
    setupNodeEvents(on, config) {
      // node event listeners
    },
    env: {
      MAILOSAUR_API_KEY: 'my_api_key_forSignUP',
      MAILOSAUR_SERVER_ID: 'my_server_id_forSignUP',
    },
    reporter: 'mochawesome',
    reporterOptions: {
      reportDir: 'cypress/reports',
      overwrite: false,
      html: true,
      json: false,
    },
  },
});
