describe('Web Table Handling',()=>{

    beforeEach(()=>{
        cy.visit('https://rahulshettyacademy.com/AutomationPractice/')
    })

    it('Handling static table',()=>{
        cy.get('.left-align table tr td:nth-child(2)').each(($cells)=>{
            if($cells.text().includes('JMETER')){
                cy.wrap($cells).next().then((priceText)=>{
                    const price = priceText.text()
                    expect(Number(price)).to.eq(25)
                })
            }
        })
    })
})