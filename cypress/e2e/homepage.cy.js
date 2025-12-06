describe('Homepage E2E Tests', () => {
  beforeEach(() => {
    cy.visit('/')
  })

  it('should display the homepage with correct title and main elements', () => {
    // Wait for animations to complete
    cy.wait(2000)
    
    // Check if the page title contains "Create Amazing Quizzes"
    cy.contains('Create Amazing Quizzes', { timeout: 10000 })
      .should('exist')

    // Check if the AI-Powered badge is visible
    cy.contains('AI-Powered Quiz Generation', { timeout: 10000 })
      .should('exist')

    // Check if the main description is present
    cy.contains('Generate personalized quizzes on any topic', { timeout: 10000 })
      .should('exist')

    // Check if the CTA button is present and clickable
    cy.get('button', { timeout: 10000 })
      .contains('Generate Your Quiz')
      .should('exist')
      .should('not.be.disabled')

    // Check if the features section exists
    cy.contains('h2', 'Why Choose Bubbles?', { timeout: 10000 })
      .should('exist')

    // Verify feature cards are present
    cy.contains('AI-Powered', { timeout: 10000 }).should('exist')
    cy.contains('Lightning Fast', { timeout: 10000 }).should('exist')
    cy.contains('Customizable', { timeout: 10000 }).should('exist')
  })

  it('should navigate to quiz page when CTA button is clicked', () => {
    // Click the "Generate Your Quiz" button
    cy.get('button')
      .contains('Generate Your Quiz')
      .click()

    // Verify we're on the quiz page
    cy.url().should('include', '/quiz')
    
    // Check if we're on the quiz generation page
    cy.contains('Generate Your Quiz')
      .should('be.visible')
    
    // Verify form elements are present
    cy.get('input[name="topic"]').should('be.visible')
    cy.get('select[name="difficulty"]').should('be.visible')
  })
})
