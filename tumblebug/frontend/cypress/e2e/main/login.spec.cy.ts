describe('TB login spec', () => {
  it('auto login at the beginning', () => {
    cy.visit('http://localhost:3000');
    cy.contains("Tumblebug GUI")
  })
})