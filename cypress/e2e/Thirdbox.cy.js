describe('Visibility Assertion',()=>{
    it('Verifying Hide and Show',()=>{
        cy.visit('https://rahulshettyacademy.com/AutomationPractice/')
        cy.get('#displayed-text').should('be.visible')
        cy.get('[id="hide-textbox"]').click()
        cy.get('[id="hide-textbox"]').should('not.be.visible')
        cy.get('#show-textbox').click()
        cy.get('#displayed-text').should('be.visible')
    })
})