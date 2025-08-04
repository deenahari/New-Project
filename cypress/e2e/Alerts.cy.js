describe('Alerts and Confirm',()=>{
    it('Handling Traditional Alerts',()=>{
        cy.visit('https://rahulshettyacademy.com/AutomationPractice/')
        cy.get('#alertbtn').click()
        cy.on('window:alert',(alertMessage)=>{
            expect(alertMessage).to.eq('Hello , share this practice page and share your knowledge')
            return true;
        })
        cy.get('#confirmbtn').click()
        cy.on('window:alert',(Confirm_Message)=>{
            expect(Confirm_Message).to.eq('Hello , Are you sure you want to confirm?')
            return false;
        })

    })
})