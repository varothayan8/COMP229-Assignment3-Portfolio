describe('Portfolio – deployed full-stack journeys', () => {
  beforeEach(() => cy.viewport(1440, 900));
  it('loads home and navigates to real MongoDB-backed projects', () => {
    cy.intercept('GET', '**/api/projects').as('projects');
    cy.visit('/');
    cy.get('#hero-title').should('be.visible');
    cy.wait('@projects').its('response.statusCode').should('eq', 200);
    cy.contains('a', 'View my work').click();
    cy.location('pathname').should('eq', '/projects');
    cy.get('h1').should('contain.text', 'Projects');
    cy.get('.project-card', {timeout:20000}).should('have.length.at.least', 1);
    cy.screenshot('01-projects-loaded');
  });
  it('loads education from the API on direct navigation and refresh', () => {
    cy.intercept('GET', '**/api/qualifications').as('education');
    cy.visit('/education');
    cy.wait('@education').its('response.statusCode').should('eq', 200);
    cy.get('.edu-card').should('have.length.at.least', 1);
    cy.reload();
    cy.get('h1').should('contain.text', 'Education');
    cy.get('.edu-card').should('have.length.at.least', 1);
    cy.screenshot('02-education-refresh');
  });
  it('rejects invalid sign-in and remains on the sign-in page', () => {
    cy.intercept('POST', '**/auth/signin').as('signin');
    cy.visit('/signin');
    cy.get('input[name=email]').type('invalid@example.test');
    cy.get('input[name=password]').type('not-a-real-password');
    cy.get('form').contains('button', 'Sign in').click();
    cy.wait('@signin').its('response.statusCode').should('be.within', 400, 499);
    cy.get('[role=alert]').should('be.visible');
    cy.location('pathname').should('eq', '/signin');
    cy.screenshot('03-invalid-signin');
  });
});
