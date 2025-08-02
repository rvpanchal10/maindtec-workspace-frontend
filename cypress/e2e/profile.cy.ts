describe('User Profile Page', () => {
  beforeEach(() => {
    cy.visit('http://localhost:3000');
  });

  it('should allow a user to update their name and see the change in the sidebar', () => {
    const newFirstName = 'Jane';
    const newLastName = 'Doe';

    cy.contains('View Profile').click();

    cy.url().should('include', '/profile');
    cy.contains('h4', 'User Profile').should('be.visible');

    cy.get('input[name="firstName"]').clear().type(newFirstName);
    cy.get('input[name="lastName"]').clear().type(newLastName);

    cy.contains('button', 'Save Changes').click();

    cy.contains('button', 'Saving...').should('be.visible');
    cy.contains('Profile updated successfully!').should('be.visible');

    cy.contains('a', 'Projects').click();
    cy.url().should('include', '/projects');

    cy.contains('nav', 'MAindTec')
      .parent()
      .contains(`${newFirstName} ${newLastName}`)
      .should('be.visible');
  });
});