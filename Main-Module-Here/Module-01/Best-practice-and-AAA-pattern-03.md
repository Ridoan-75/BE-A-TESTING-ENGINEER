# 📝 Best Practices for Writing Tests & AAA Pattern

## 📖 Overview

Writing tests is not just about checking whether your code works—it is also about making your tests **clean, readable, and maintainable**.

A well-written test should clearly describe:

- What is being tested
- What input is provided
- What result is expected

One of the most widely used approaches for writing clean tests is the **AAA Pattern**.

---

# 🎯 What is the AAA Pattern?

AAA stands for:

- **A** → Arrange
- **A** → Action
- **A** → Assertion

This pattern helps organize every test into three simple steps, making it easier to understand and maintain.

```
Arrange
   ↓
Action
   ↓
Assertion
```

---

# 1️⃣ Arrange

The **Arrange** section prepares everything needed for the test.

This usually includes:

- Creating variables
- Preparing input data
- Setting expected results

Example:

```js
const numbers = [1, 2, 3];
const expectedResult = 6;
```

Nothing is executed here.

We are simply preparing the test.

---

# 2️⃣ Action

The **Action** section executes the code being tested.

Example:

```js
const result = add(numbers);
```

Here, we call the `add()` function and store the returned value.

---

# 3️⃣ Assertion

The **Assertion** section verifies that the actual result matches the expected result.

Example:

```js
expect(result).toBe(expectedResult);
```

If both values are equal, the test passes.

Otherwise, it fails.

---

# 🧮 Function Under Test

```js
export function add(numbers) {
  let sum = 0;

  for (const number of numbers) {
    sum += +number;
  }

  return sum;
}
```

### What changed?

```js
sum += +number;
```

The unary `+` converts values into numbers.

For example:

```js
+"5"      // 5
+"10"     // 10
+"abc"    // NaN
```

This allows numeric strings like `"2"` to behave as numbers.

---

# 🧪 Test Case 1

### Scenario

The function should return the correct sum when an array of numbers is provided.

```js
it("should return the sum if an array of numbers is provided", () => {
  // Arrange
  const numbers = [1, 2, 3];
  const expectedResult = numbers.reduce((acc, cur) => acc + cur);

  // Act
  const result = add(numbers);

  // Assert
  expect(result).toBe(expectedResult);
});
```

### Explanation

**Arrange**

```js
const numbers = [1, 2, 3];
```

Prepare the input data.

```js
const expectedResult = numbers.reduce((acc, cur) => acc + cur);
```

Calculate the expected value dynamically.

---

**Act**

```js
const result = add(numbers);
```

Execute the function.

---

**Assert**

```js
expect(result).toBe(expectedResult);
```

Verify the returned value.

---

# 🧪 Test Case 2

### Scenario

The function should return **NaN** when an invalid value exists.

```js
it("should provide NaN if at least one invalid number is provided", () => {
  // Arrange
  const numbers = [1, "invalid", 3];

  // Act
  const result = add(numbers);

  // Assert
  expect(result).toBeNaN();
});
```

### Why `toBeNaN()`?

`NaN` is a special value in JavaScript.

This will **not** work:

```js
expect(result).toBe(NaN);
```

Because:

```js
NaN === NaN // false
```

Instead, Vitest provides:

```js
expect(result).toBeNaN();
```

which correctly checks whether a value is `NaN`.

---

# 🧪 Test Case 3

### Scenario

The function should correctly handle numeric strings.

```js
it("should provide correct sum if an array of numeric strings is provided", () => {
  // Arrange
  const numbers = [1, "2", 3];
  const expectedResult = numbers.reduce((acc, cur) => +acc + +cur);

  // Act
  const result = add(numbers);

  // Assert
  expect(result).toBe(expectedResult);
});
```

### Why does this work?

Because the function converts every value into a number using:

```js
+number
```

So:

```js
"2"
```

becomes

```js
2
```

before being added.

---

# 💡 Best Practices for Writing Tests

✅ Write descriptive test names.

```js
it("should return the correct sum")
```

❌ Avoid vague names.

```js
it("test")
```

---

✅ Follow the AAA Pattern.

```
Arrange
Act
Assert
```

---

✅ Test one behavior at a time.

Each test should verify a single expectation.

---

✅ Keep tests independent.

One test should never depend on another.

---

✅ Use meaningful variable names.

```js
expectedResult
```

is better than

```js
x
```

---

✅ Cover edge cases.

Examples:

- Empty array
- Invalid values
- Numeric strings
- Negative numbers
- Decimal numbers

---

# 📝 Summary

In this lesson, we learned:

- What the AAA Pattern is
- Why it is considered a testing best practice
- How to structure tests using Arrange, Act, and Assert
- How to write clean and readable test cases
- How to use `toBe()`
- How to use `toBeNaN()`
- Why unary `+` is useful for numeric strings
- The importance of descriptive test names and independent tests

---

<p align="middle">
  <a href="./chapter-2/README.md">
    <img src="https://img.shields.io/badge/Next_Page-➜-blue?style=for-the-badge" alt="Next">
  </a>
</p>