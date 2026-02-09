import { describe, test, expect } from "vitest";
import { isPalindrome } from "./isPalindrome.js";

describe("isPalindrome", () => {
  test("returns true for palindrome", () => {
    expect(isPalindrome("racecar")).toBe(true);
  });

  test("returns false for non-palindrome", () => {
    expect(isPalindrome("hello")).toBe(false);
  });
});