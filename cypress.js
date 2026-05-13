describe("Google Search", () => {

    it("Search Cypress testing", () => {
  
      cy.visit("https://google.com")
  
      cy.get("textarea[name='q']")
        .type("Cypress testing{enter}")
  
    })
  
  })