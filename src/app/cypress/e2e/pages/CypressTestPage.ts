export class CypressTestPage {
  visit() {
    cy.visit('/cypress');
  }

  enterFieldOne(fieldOne: string) {
    cy.get('[data-cy=fieldOne]').type(fieldOne);
  }

  enterFieldTwo(fieldTwo: string) {
    cy.get('[data-cy=fieldTwo]').type(fieldTwo);
  }

  submit() {
    cy.get('[data-cy=cypressTestForm-btn]').click();
  }
}
