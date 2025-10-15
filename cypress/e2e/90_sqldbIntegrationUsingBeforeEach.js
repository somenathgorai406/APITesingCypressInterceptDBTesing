/// <reference types="cypress" />

describe('My Second Test Suite', function () {
    let data;
    beforeEach(() => {
        cy.visit('https://example.cypress.io/commands/waiting')

        cy.sqlserver("select * from Persons").then(function (result) {
            data = result
        })
    })
    it('My FirstTest case', function () {
        cy.get('.wait-input1').type(data[0][2])
        cy.wait(1000)
        cy.get('.wait-input2').type(data[1][1])
        cy.wait(1000);
    })
})


