import { describe, test, expect } from "vitest";
import { findMax } from "./findMax.js";

describe("findMax", () => {
  test("finds max in positive numbers", () => {
    expect(findMax([1, 3, 7, 2])).toBe(7);
  });

  test("returns null for empty array", () => {
    expect(findMax([])).toBeNull();
  });
});