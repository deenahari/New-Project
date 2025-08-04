describe('Amazon project',()=>{
    it('Choosing a mobile under 15k',()=>{
        cy.visit('https://www.amazon.in/')
        cy.get('input#twotabsearchtextbox').type('Mobile under 15k')
        cy.get('input#nav-search-submit-button').click()
        cy.get('button#s-all-filters-announce').click()
        
    })
})