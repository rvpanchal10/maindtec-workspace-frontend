describe('Projects Page', () => {
  beforeEach(() => {
    cy.visit('http://localhost:3000/projects');
  });

  it('should filter the project list based on the search input', () => {
    cy.contains('h3', 'AI Chatbot Interface').should('be.visible');

    cy.get('[data-cy="search-input"]').type('Portfolio');

    cy.contains('h3', 'AI Chatbot Interface').should('not.exist');
    cy.contains('h3', 'Next.js Portfolio Site').should('be.visible');
  });

  it('should navigate to a project details page when a card is clicked', () => {
    cy.contains('h3', 'AI Chatbot Interface').click();

    cy.url().should('include', '/projects/project-1');
    cy.contains('h4', 'AI Chatbot Interface').should('be.visible');
  });
});