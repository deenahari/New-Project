describe('Open Tab',()=>{
    it('Invoke Method',()=>{
        cy.visit('https://rahulshettyacademy.com/AutomationPractice/')
        cy.get('[id="opentab"]').first().invoke('removeAttr','target').click()
    }) 
})