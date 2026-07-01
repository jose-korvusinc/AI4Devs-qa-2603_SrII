npm install --save-dev cypress

sudo apt-get install libgtk-3-0t64 libgbm-dev libnotify-dev libnss3 libxss1 libasound2t64 libxtst6 xauth xvfb

npx cypress open

Create new spec E2E and configuration

Ejecutar en claude el primer prompts del fichero `promts.md`

Respuestas a las preguntas que me hace claude:
User answered Claude's questions:
  ⎿  · How should the tests get their data? → Stub APIs with cy.intercept + fixtures
     · Which position_id should the three tests target? → id = 1
     · For test 3 (candidates + their state), what should be asserted? → Name + rating dots count
     · OK to add `baseUrl: 'http://localhost:3000'` to cypress.config.ts so tests can use `cy.visit('/positions/1')`? → Yes, add baseUrl
