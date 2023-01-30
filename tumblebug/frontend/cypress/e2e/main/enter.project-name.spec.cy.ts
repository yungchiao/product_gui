describe('template spec', () => {
  it('passes', () => {
    cy.visit('http://localhost:3000')
    cy.get('input[placeholder="專案名稱"]').type("foobar")

  })
})