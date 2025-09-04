import { defineConfig } from "cypress";
// import { Environment } from '../../environments/environment.dev';

export default defineConfig({
  e2e: {
    baseUrl: "http://localhost:4200",
    setupNodeEvents(on, config) {
      // node event listeners
    },
    specPattern: "cypress/e2e/**/*.{cy,spec}.{js,jsx,ts,tsx}",
    supportFile: false,
  },
});
