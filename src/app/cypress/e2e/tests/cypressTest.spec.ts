import { CypressTestPage } from '../pages/CypressTestPage';
import { mockApiResponse, assertText } from '../../utils/testUtils';

const cypressTestPage = new CypressTestPage();

describe('Cypress Test', () => {
  beforeEach(() => {
    mockApiResponse('/api/cypress', 'POST', 'loginRequest', 'cypress-success.json');
  });

  it('should log in successfully', () => {
    cypressTestPage.visit();
    cypressTestPage.enterFieldOne('testuser');
    cypressTestPage.enterFieldTwo('testpass');
    cypressTestPage.submit();

    cy.wait('@cypressRequest');
    assertText('.welcome-message', 'Welcome, testuser');
  });
});
