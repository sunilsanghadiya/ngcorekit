

Cypress.Commands.add('cypressTest', (fieldOne, fieldTwo) => {
  cy.visit('/cypress');
  cy.get('[data-cy=fieldOne]').type(fieldOne);
  cy.get('[data-cy=fieldTwo]').type(fieldTwo);
  cy.get('[data-cy=cypressTestForm-btn]').click();
});