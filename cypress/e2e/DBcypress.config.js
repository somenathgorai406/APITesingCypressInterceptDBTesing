
const { defineConfig } = require("cypress");

/////////////////////////cypress-sql-server/////////////////////////
const sqlServer = require('cypress-sql-server');

async function setupNodeEvents(on, config) {
//////////////////////////////////////////////////////
  config.db = {
    userName: "rsa",
    password: "Azure!10",
    server: "rsadbdemo2.database.windows.net",
    options: {
      database: "rahulshettyacademy",
      encrypt: true,
      rowCollectionOnRequestCompletion: true
    }
  }
  tasks = sqlServer.loadDBPlugin(config.db);
  on('task', tasks);
  // Make sure to return the config object as it might have been modified by the plugin.
  return config;
}
//////////////////////////////////////////////////////
module.exports = defineConfig({

  defaultCommandTimeout: 6000,
  env: {
    url: "https://rahulshettyacademy.com",
  },


  retries: {
    runMode: 1,

  },
  projectId: "nodpcq",

  e2e: {
    setupNodeEvents,
    specPattern: 'cypress/integration/examples/*.js'

  },
});

//messages -> json file ->html