import { describe, test, expect } from "vitest";
import { reverseString } from "./reverseString.js";

describe("reverseString", () => {
  test("reverses a normal string", () => {
    expect(reverseString("hello")).toBe("olleh");
  });

  test("handles empty string", () => {
    expect(reverseString("")).toBe("");
  });
});