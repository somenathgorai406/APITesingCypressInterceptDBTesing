const { defineConfig } = require("cypress");
import { allureCypress } from "allure-cypress/reporter";

module.exports = defineConfig({

  e2e: {
    specPattern: 'cypress/e2e/',

    setupNodeEvents(on, config) {
      allureCypress(on, config);
      // implement node event listeners here
    },
  },
});
