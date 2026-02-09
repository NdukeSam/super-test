import { describe, test, expect } from "vitest";
import { multiply } from "./multiply.js";

describe("multiply", () => {
  test("multiplies two numbers", () => {
    expect(multiply(2, 4)).toBe(8);
  });

  test("multiplies with zero", () => {
    expect(multiply(5, 0)).toBe(0);
  });
});