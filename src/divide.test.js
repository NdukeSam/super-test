import { describe, test, expect } from "vitest";
import { divide } from "./divide.js";

describe("divide", () => {
  test("divides two numbers", () => {
    expect(divide(10, 2)).toBe(5);
  });

  test("returns null when dividing by zero", () => {
    expect(divide(10, 0)).toBeNull();
  });
});