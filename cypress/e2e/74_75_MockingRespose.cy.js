/// <reference types="cypress" />
describe('74_75. Mock HTTP Responses for generating Stub Data to test edge', function () {
    it('75. Mock HTTP Responses for generating Stub Data to test edge', function () {

        // Step 1: Visit AUT (Application Under Test)
        cy.visit("https://rahulshettyacademy.com/angularAppdemo/");
        // Step 2: Intercept the GET request
        cy.intercept({
            method: 'GET',
            url: 'https://rahulshettyacademy.com/Library/GetBook.php?AuthorName=shetty'
        },
            {
                // Step 3: Mock/Stub Response
                statusCode: 200,
                body: [{
                    "book_name": "RestAssured with Java",
                    "isbn": "RSU",
                    "aisle": "2301"
                }]
            }).as('bookretrievals')   // Alias to track the request
        // Step 4: Trigger the API call (button triggers request)
        cy.get("button[class='btn btn-primary']").click()
        // Step 5: Wait for the intercepted request to complete
        cy.wait('@bookretrievals')
        // Step 6: Assertion → App should display text based on stub data
        cy.get('p').should('have.text', 'Oops only 1 Book available')

    })
})

/*
cy.intercept({
   method: 'GET',          // Request object → type of HTTP method
   url: '/api/endpoint'    // Request object → which endpoint to watch
},
{
   statusCode: 200,        // Response object → what status to return
   body: { ... }           // Response object → fake data
}).as('aliasName')*/