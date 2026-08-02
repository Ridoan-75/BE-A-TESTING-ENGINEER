# 🚨 Writing Tests for Thrown Errors & Multiple Assertions

## 📖 Overview

In real-world applications, we don't only test successful scenarios—we also need to verify how our code behaves when something goes wrong.

In this lesson, we learned how to:

- Test functions that throw errors
- Verify expected exceptions using `toThrow()`
- Match specific error messages
- Write multiple assertions in a single test
- Use `.not` to check negative conditions

These techniques help ensure that our application handles invalid inputs safely and behaves as expected.

---

# 🎯 Why Test Error Cases?

Imagine a function that only works with arrays.

If someone accidentally passes:

```js
add();
```

or

```js
add(1, 2, 3);
```

The function should fail instead of producing unexpected results.

Testing these situations helps us catch bugs before they reach production.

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

This function expects **one argument**, and that argument must be an iterable (such as an array).

---

# 🧪 Testing Thrown Errors

## Test 1 — No Arguments Provided

```js
it("should throw an error if no arguments are provided", () => {
  const resultFn = () => {
    add();
  };

  expect(resultFn).toThrow();
});
```

### Explanation

Instead of calling:

```js
add();
```

we wrap it inside another function.

```js
const resultFn = () => {
  add();
};
```

This allows Vitest to execute the function and check whether it throws an error.

Finally,

```js
expect(resultFn).toThrow();
```

verifies that **an error is thrown**.

---

# ❓ Why Don't We Write This?

```js
expect(add()).toThrow();
```

Because `add()` executes immediately.

If it throws an error, the test fails before `expect()` can verify it.

Instead, always wrap the function:

```js
expect(() => add()).toThrow();
```

---

# 🧪 Testing a Specific Error

## Test 2 — Multiple Arguments

```js
it("should throw an error if multiple arguments are provided", () => {
  const resultFn = () => {
    add(1, 2, 3);
  };

  expect(resultFn).toThrow(/is not iterable/i);
});
```

### What does this check?

```js
.toThrow(/is not iterable/i)
```

It verifies that the thrown error message contains:

```
is not iterable
```

The `i` flag makes the match **case-insensitive**.

So all of these would match:

```
is not iterable
Is Not Iterable
IS NOT ITERABLE
```

---

# 🧪 Multiple Assertions

Sometimes one assertion isn't enough.

A single test can verify multiple conditions.

---

# Function Under Test

```js
export function transformToNumber(value) {
  return +value;
}
```

This function converts a value into a number using the unary `+` operator.

---

# Example Test

```js
it("should return the number if a numeric string is provided", () => {
  const stringNumber = "5";

  const result = transformToNumber(stringNumber);

  expect(result).toBeTypeOf("number");
  expect(result).not.toBeTypeOf("string");
  expect(isNaN(result)).not.toBe(true);
});
```

---

# Understanding Each Assertion

## Assertion 1

```js
expect(result).toBeTypeOf("number");
```

Checks that the returned value is a **number**.

---

## Assertion 2

```js
expect(result).not.toBeTypeOf("string");
```

The `.not` modifier reverses the expectation.

Instead of checking:

> Is it a string?

it checks:

> It should **not** be a string.

---

## Assertion 3

```js
expect(isNaN(result)).not.toBe(true);
```

This verifies that the converted value is **not NaN**.

For example:

```js
+"5"
```

returns

```js
5
```

So the assertion passes.

---

# 🧩 Why Use Multiple Assertions?

Sometimes verifying only one thing isn't enough.

Instead of checking:

```js
expect(result).toBe(5);
```

we can also verify:

- The data type
- Whether the value is valid
- Whether it is not another type

This makes tests more reliable.

---

# 💡 Best Practices

✅ Wrap functions when testing errors.

```js
expect(() => myFunction()).toThrow();
```

---

✅ Use descriptive test names.

```js
it("should throw an error if no arguments are provided")
```

---

✅ Test both successful and failing scenarios.

Good test suites cover:

- Valid inputs
- Invalid inputs
- Edge cases
- Error handling

---

✅ Use `.not` for negative assertions.

```js
expect(value).not.toBeNull();
```

---

✅ Match specific error messages when necessary.

```js
expect(fn).toThrow(/invalid input/i);
```

This ensures the correct error is thrown.

---

# 📝 Summary

In this lesson, we learned:

- How to test functions that throw errors
- Why error tests should wrap functions inside another function
- How to use `toThrow()`
- How to verify specific error messages
- How to write multiple assertions in a single test
- How to use `.not`
- How to validate both values and data types

---

<p align="middle">
  <a href="./chapter-2/README.md">
    <img src="https://img.shields.io/badge/Next_Page-➜-blue?style=for-the-badge" alt="Next">
  </a>
</p>