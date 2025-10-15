describe('84: JWT Session', () => {
    it('84. Save JWT in LocalStorage to Skip Login Page', () => {
        cy.LoginAPI().then(() => {
            cy.visit("https://rahulshettyacademy.com/client", {
                onBeforeLoad: (window) => {
                    window.localStorage.setItem('token', Cypress.env('token'))
                }
            })
        })
    })
})

//check custom command in commands.js file
/*
Cypress.Commands.add("LoginAPI", () => {
    cy.request("POST", "https://rahulshettyacademy.com/api/ecom/auth/login", {
        userEmail: "anshika@gmail.com",
        userPassword: "Iamking@000"
    }).then((response) => {
        expect(response.status).to.eq(200)
        Cypress.env('token', response.body.token)  // Save token globally
    })
})
*/