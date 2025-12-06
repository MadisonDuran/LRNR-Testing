/**
 * @jest-environment jsdom
 */

// Simple tests for quiz form validation logic
describe('Quiz Form Unit Tests', () => {
  test('should validate form data correctly', () => {
    const validateFormData = (formData) => {
      const errors = [];
      
      if (!formData.topic || !formData.topic.trim()) {
        errors.push('Topic is required');
      }
      
      if (formData.questions < 1 || formData.questions > 15) {
        errors.push('Questions must be between 1 and 15');
      }
      
      return errors;
    };

    // Valid form data
    const validData = { topic: 'JavaScript', questions: 5 };
    expect(validateFormData(validData)).toHaveLength(0);

    // Invalid form data
    const invalidData = { topic: '', questions: 20 };
    const errors = validateFormData(invalidData);
    expect(errors).toContain('Topic is required');
    expect(errors).toContain('Questions must be between 1 and 15');
  });

  test('should format quiz API request data', () => {
    const formatQuizRequest = (formData) => {
      return {
        topic: formData.topic,
        difficulty: formData.difficulty || 'Beginner',
        numOfQuestions: parseInt(formData.questions) || 5,
        personality: formData.questionStyle || 'Normal'
      };
    };

    const formData = {
      topic: 'JavaScript',
      difficulty: 'Intermediate',
      questions: '3',
      questionStyle: 'Friendly'
    };

    const result = formatQuizRequest(formData);
    
    expect(result.topic).toBe('JavaScript');
    expect(result.difficulty).toBe('Intermediate');
    expect(result.numOfQuestions).toBe(3);
    expect(result.personality).toBe('Friendly');
  });
});
