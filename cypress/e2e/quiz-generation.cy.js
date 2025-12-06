describe('Quiz Page E2E Tests', () => {
  beforeEach(() => {
    cy.visit('/quiz')
  })

  it('should display quiz generation form with all required fields', () => {
    // Check page title
    cy.contains('h2', 'Generate Your Quiz')
      .should('be.visible')

    // Check all form fields are present
    cy.get('input[name="topic"]')
      .should('be.visible')
      .should('have.attr', 'placeholder', 'Type or select a topic...')

    cy.get('select[name="difficulty"]')
      .should('be.visible')

    cy.get('select[name="questions"]')
      .should('be.visible')

    cy.get('input[name="questionStyle"]')
      .should('be.visible')
      .should('have.attr', 'placeholder', 'Type or select a style...')

    // Check submit button
    cy.get('button[type="submit"]')
      .should('be.visible')
      .should('contain', 'Generate Quiz')
  })

  it('should fill out form and attempt quiz generation', () => {
    // Fill out the topic field
    cy.get('input[name="topic"]')
      .type('JavaScript')
      .should('have.value', 'JavaScript')

    // Select difficulty
    cy.get('select[name="difficulty"]')
      .select('Beginner')
      .should('have.value', 'Beginner')

    // Select number of questions
    cy.get('select[name="questions"]')
      .select('3')
      .should('have.value', '3')

    // Fill out question style
    cy.get('input[name="questionStyle"]')
      .type('Normal')
      .should('have.value', 'Normal')

    // Submit the form
    cy.get('button[type="submit"]')
      .click()

    // Check that the button shows loading state or navigation occurs
    // Note: This might show "Generating..." or navigate to quiz taking page
    cy.get('button[type="submit"]', { timeout: 10000 })
      .should('contain.text', 'Generating Quiz')
  })
})
