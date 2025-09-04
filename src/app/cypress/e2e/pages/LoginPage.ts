export class LoginPage {
  visit() {
    cy.visit('/login');
  }

  enterUsername(username: string) {
    cy.get('[data-cy=username]').type(username);
  }

  enterPassword(password: string) {
    cy.get('[data-cy=password]').type(password);
  }

  submit() {
    cy.get('[data-cy=login-btn]').click();
  }
}
