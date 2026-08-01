import { it, expect } from 'vitest';
import { add } from './math.js';

it('should return the sum if an array of numbers is provided', () => {
  const result = add([1, 2, 3]);

  expect(result).toBe(6);
});