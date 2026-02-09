import { describe, test, expect } from "vitest";
import { add } from "./add.js";

describe("add", () => {
  test("adds two positive numbers", () => {
    expect(add(2, 3)).toBe(5);
  });

  test("adds negative and positive numbers", () => {
    expect(add(-2, 3)).toBe(1);
  });
});