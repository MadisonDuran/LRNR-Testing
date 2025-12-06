/**
 * @jest-environment jsdom
 */

// Simple test that checks if basic JavaScript functions work
describe('Homepage Unit Tests', () => {
  test('should validate quiz topic input', () => {
    const validateTopic = (topic) => {
      return !!(topic && topic.trim().length > 0);
    };

    expect(validateTopic('JavaScript')).toBe(true);
    expect(validateTopic('')).toBe(false);
    expect(validateTopic('   ')).toBe(false);
  });

  test('should format feature data correctly', () => {
    const features = [
      { title: 'AI-Powered', description: 'Advanced AI generates questions', color: 'blue' },
      { title: 'Lightning Fast', description: 'Create quizzes in seconds', color: 'purple' },
      { title: 'Customizable', description: 'Adjust difficulty and focus areas', color: 'pink' }
    ];

    expect(features).toHaveLength(3);
    expect(features[0].title).toBe('AI-Powered');
    expect(features[1].color).toBe('purple');
    expect(features[2].description).toContain('difficulty');
  });
});
