/// <reference types="cypress" />

describe('78 Mocking HTTP Requests for Security Scenarios', function () {
    it('78 Mocking HTTP Requests for Security Scenarios', function () {
        cy.visit("https://rahulshettyacademy.com/angularAppdemo/");
        cy.intercept(
            'GET',
            'https://rahulshettyacademy.com/Library/GetBook.php?AuthorName=shetty',
            (req) => {
                // Step 1: Modify the request URL before it goes to server
                req.url = "https://rahulshettyacademy.com/Library/GetBook.php?AuthorName=malhotra"
                // Step 2: Continue request & inspect response
                req.continue((res) => {
                    // Example assertion (uncomment in real test):
                    expect(res.statusCode).to.equal(403) //this should pass in real test
                })
            }
        ).as("dummyUrl")
        // Step 3: Trigger the request
        cy.get("button[class='btn btn-primary']").click()
        // Step 4: Wait for intercepted request
        cy.wait('@dummyUrl')
    })
})

/*
Key Syntax:
cy.intercept('GET', originalUrl, (req) => {
    req.url = modifiedUrl
    req.continue((res) => {
        expect(res.statusCode).to.equal(403)   // Security assertion
    })
}).as('aliasName')*/