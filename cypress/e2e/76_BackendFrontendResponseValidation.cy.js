/// <reference types="cypress" />

describe('76. Integration Testing with Frontend & Backend Response Validation', function () {

    it('76. Integration Testing with Frontend & Backend Response Validation', function () {

        // Step 1: Visit the app
        cy.visit("https://rahulshettyacademy.com/angularAppdemo/");
        // Step 2: Intercept the API call and stub response
        cy.intercept({
            method: 'GET',
            url: 'https://rahulshettyacademy.com/Library/GetBook.php?AuthorName=shetty'
        },
            {
                statusCode: 200,
                body: [{
                    "book_name": "RestAssured with Java",
                    "isbn": "RSU",
                    "aisle": "2301"
                }]
            }).as('bookretrievals')
        // Step 3: Trigger the request by clicking button
        cy.get("button[class='btn btn-primary']").click()
        // Step 4: Wait for API response and validate
        cy.wait('@bookretrievals').then(({ request, response }) => {
            // Assertion: Table rows should equal API response length + 1 (header row)
            cy.get('tr').should('have.length', response.body.length + 1)
        })
        // Step 5: Assertion for message
        cy.get('p').should('have.text', 'Oops only 1 Book available')

    })
})

//Key Point: cy.wait('@alias').should(({request,response})=>{})
//cy.get('tr').should('have.length', response.body.length + 1)