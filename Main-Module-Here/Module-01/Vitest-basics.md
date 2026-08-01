# ⚡ Vitest Basics

## 📖 Overview

In this lesson, we explored **Vitest**, a modern testing framework designed for Vite-based projects. We also compared it with **Jest** to understand why many developers prefer Vitest for modern JavaScript and TypeScript applications.

---

# 🤔 What is Vitest?

Vitest is a fast, lightweight, and modern testing framework built specifically for the Vite ecosystem.

It provides an excellent developer experience with minimal configuration while supporting modern JavaScript features out of the box.

---

# ⚔️ Jest vs Vitest

|         Feature       |                 Jest                    |               Vitest                |
|-----------------------|-----------------------------------------|-------------------------------------|
| ⚡ Performance       | Slightly slower                          | Faster                              |
| 📦 ES Module Support | Barely supports ES Modules               | Native ES Module support            |
| ⚙️ Configuration     | Can be difficult to configure            | Works with minimal configuration    |
| 🛠 Additional Tools   | Often requires extra tools and workflows | No extra tools or workflows needed  |

### Why Choose Vitest?

- ⚡ Faster test execution
- 📦 Native ES Module support
- 🔧 Minimal configuration
- 🚀 Excellent integration with Vite
- 🧩 Clean and modern developer experience

---

# 🛠 Basic Project Setup

Install Vitest using npm:

```bash
npm install -D vitest
```

Add the following script to your `package.json`:

```json
{
  "scripts": {
    "test": "vitest"
  }
}
```

Run the test runner:

```bash
npm test
```

Or

```bash
npx vitest
```

---

# 🧮 Example Function

**math.js**

```js
export function add(numbers) {
  let sum = 0;

  for (const number of numbers) {
    sum += number;
  }

  return sum;
}
```

This function receives an array of numbers and returns their total sum.

---

# 🧪 Writing Your First Test

**math.test.js**

```js
import { it, expect } from 'vitest';
import { add } from './math.js';

it('should return the sum if an array of numbers is provided', () => {
  const result = add([1, 2, 3]);

  expect(result).toBe(6);
});
```

---

# 🔍 Understanding the Test

```js
it('should return the sum if an array of numbers is provided', () => {

});
```

- `it()` is used to define a single test case.
- The first argument is a description of what the test should do.
- The second argument is a callback function containing the test logic.

---

```js
const result = add([1, 2, 3]);
```

- Calls the `add()` function.
- Stores the returned value in the `result` variable.

---

```js
expect(result)
```

- `expect()` receives the actual value.
- It is used to make assertions about the result.

---

```js
.toBe(6);
```

- `toBe()` checks if the received value is exactly equal to the expected value.
- If `result` equals `6`, the test passes.
- Otherwise, the test fails.

---

# 📌 Test Flow

```
Call Function
      │
      ▼
Receive Result
      │
      ▼
expect(result)
      │
      ▼
Compare with Expected Value
      │
      ▼
✅ Pass  or  ❌ Fail
```

---

# 💡 Key Concepts

- **Vitest** is a modern testing framework for Vite.
- It offers better performance than Jest in many cases.
- It supports **ES Modules** out of the box.
- Tests are written using `it()`.
- Assertions are made using `expect()`.
- `toBe()` compares the actual value with the expected value.

---

# 📝 Summary

In this lesson, we learned:

- What Vitest is
- Why developers prefer Vitest over Jest
- The differences between Jest and Vitest
- How to set up Vitest
- How to write a simple function
- How to write your first test case
- How `it()`, `expect()`, and `toBe()` work together

---

<p align="middle">
  <a href="./chapter-2/README.md">
    <img src="https://img.shields.io/badge/Next_Page-➜-blue?style=for-the-badge" alt="Next">
  </a>
</p>
