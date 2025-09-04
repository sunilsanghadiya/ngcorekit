export const waitForApi = (alias: string, timeout = 5000) => {
  cy.wait(`@${alias}`, { timeout });
};

export const assertText = (selector: string, expectedText: string) => {
  cy.get(selector).should('contain.text', expectedText);
};

export const mockApiResponse = (
  url: string,
  method: any = 'GET',
  alias: string,
  fixture: string
) => {
  cy.intercept(method, url, { fixture }).as(alias);
};