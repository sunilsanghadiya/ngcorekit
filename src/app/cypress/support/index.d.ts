declare namespace Cypress {
  
  interface Chainable {
    cypressTest(fieldOne: string, fieldTwo: string): Chainable<void>;
  }
}

