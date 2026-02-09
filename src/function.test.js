// functions.test.js
import { describe, test, expect } from "vitest";
import {
  add,
  subtract,
  multiply,
  divide,
  reverseString,
  isPalindrome,
  findMax,
} from "./function.js";

describe("add", () => {
  test("adds two positive numbers", () => {
    expect(add(2, 3)).toBe(5);
  });

  test("adds negative and positive numbers", () => {
    expect(add(-2, 3)).toBe(1);
  });
});

describe("subtract", () => {
  test("subtracts two numbers", () => {
    expect(subtract(5, 3)).toBe(2);
  });

  test("handles negative results", () => {
    expect(subtract(3, 5)).toBe(-2);
  });
});

describe("multiply", () => {
  test("multiplies two numbers", () => {
    expect(multiply(2, 4)).toBe(8);
  });

  test("multiplies with zero", () => {
    expect(multiply(5, 0)).toBe(0);
  });
});

describe("divide", () => {
  test("divides two numbers", () => {
    expect(divide(10, 2)).toBe(5);
  });

  test("returns null when dividing by zero", () => {
    expect(divide(10, 0)).toBeNull();
  });
});

describe("reverseString", () => {
  test("reverses a normal string", () => {
    expect(reverseString("hello")).toBe("olleh");
  });

  test("handles empty string", () => {
    expect(reverseString("")).toBe("");
  });
});

describe("isPalindrome", () => {
  test("returns true for palindrome", () => {
    expect(isPalindrome("racecar")).toBe(true);
  });

  test("returns false for non-palindrome", () => {
    expect(isPalindrome("hello")).toBe(false);
  });
});

describe("findMax", () => {
  test("finds max in positive numbers", () => {
    expect(findMax([1, 3, 7, 2])).toBe(7);
  });

  test("returns null for empty array", () => {
    expect(findMax([])).toBeNull();
  });
});