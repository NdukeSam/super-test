import { describe, test, expect } from "vitest";
import { subtract } from "./subtract.js";

describe("subtract", () => {
  test("subtracts two numbers", () => {
    expect(subtract(5, 3)).toBe(2);
  });

  test("handles negative results", () => {
    expect(subtract(3, 5)).toBe(-2);
  });
});