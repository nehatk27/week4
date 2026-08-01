/**
 * @jest-environment node
 */

const { formatData } = require('./tddDate');
describe('Test-Driven Development Mini Excercise', () => {
  const standardDate = new Date(2026, 3, 5); // months are 0 indexed.(so 3 = April)

  test('1. should support DD/MM/YYYY format', () => {
    expect(formatData(standardDate, 'DD/MM/YYYY')).toBe('05/04/2026');
  });

  test('2. should support YYYY-MM-DD format', () => {
    expect(formatData(standardDate, 'YYYY-MM-DD')).toBe('2026-04-05');
  });

  test('3. should support Month DD, YYYY format', () => {
    expect(formatData(standardDate, 'Month DD, YYYY')).toBe('April 05, 2026');
  });

  test('4. should return relative past string for dates in the past', () => {
    const threeDaysAgo = new Date(2026, 6, 29);
    expect(formatData(threeDaysAgo, 'relative')).toBe('3 days ago');
  });

  test('5. should return relative future string for dates in the future', () => {
    const twoDaysAhead = new Date(2026, 7, 3);
    expect(formatData(twoDaysAhead, 'relative')).toBe('in 2 days');
  });

  test('6. should successfully handle December 31 boundary rules', () => {
    const dec31 = new Date(2026, 11, 31);
    expect(formatData(dec31, 'DD/MM/YYYY')).toBe('31/12/2026');
  });

  test('7. should respect leap year rules correctly', () => {
    const leapDay = new Date(2024, 1, 29);
    expect(formatData(leapDay, 'YYYY-MM-DD')).toBe('2024-02-29');
  });

  test('8. should throw an error or handle invalid input data', () => {
    expect(() => formatData(null, 'YYYY-MM-DD')).toThrow('Invalid date format');
  });
});
