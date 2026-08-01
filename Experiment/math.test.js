import { it, expect } from "vitest";
import { add } from "./math.js";

it("should return the sum if an array of numbers is provided", () => {
  // following AAA pattern
  // Arrange
  const numbers = [1, 2, 3];
  const expectedResult = numbers.reduce((acc, cur) => acc + cur);

  // Action
  const result = add(numbers);

  //   Assertion
  expect(result).toBe(expectedResult);
});

// Test 2
it("should provide NaN if at least one invalid number is provided", () => {
  // following AAA pattern
  // Arrange
  const numbers = [1, "invalid", 3];
  const expectedResult = NaN;

  // Action
  const result = add(numbers);

  //   Assertion
  expect(result).toBeNaN();
});

// Test 3
it("should provide correct sum if an array numeric string is provided", () => {
  // following AAA pattern
  // Arrange
  const numbers = [1, "2", 3];
  const expectedResult = numbers.reduce((acc, cur) => +acc + +cur);

  // Action
  const result = add(numbers);

  //   Assertion
  expect(result).toBe(expectedResult);
});
