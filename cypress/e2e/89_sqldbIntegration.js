/// <reference types="cypress" />

describe('My Second Test Suite', function () {

    it('My FirstTest case', function () {
        cy.log("hello")
        cy.sqlServer("select * from Person").then(function (result) {
            console.log(result[0][1])
        })
    })

})
/////////////////////////cypress-sql-server/////////////////////////
/*
To use this plugin, follow these steps to set it up in your Cypress project:
install cypress-sql-server
open-->https://www.npmjs.com/package/cypress-sql-server

1)npm install --save-dev cypress-sql-server

2) in plugin or config file,
The plug-in can be initialised in your cypress/plugins/index.js file as below.

const sqlServer = require('cypress-sql-server');

module.exports = (on, config) => {
  tasks = sqlServer.loadDBPlugin(config.db);
  on('task', tasks);
}

3) in  config file,
"db": {
    "userName": "",
    "password": "",
    "server": "",
    "options": {
        "database": "",
        "encrypt": true,
        "rowCollectionOnRequestCompletion" : true
    }
}

4)cy.sqlServer(`SELECT 'test').should('eq', 'test');
    */