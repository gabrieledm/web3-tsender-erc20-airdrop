import {describe, it, expect} from "vitest";
import { calculateTotal } from "./calculateTotal";

describe("calculateTotal", () => {
  it("sums valid numbers", () => {
    expect(calculateTotal("100,200,300")).toBe(600);
  });

  it("handles whitespace", () => {
    expect(calculateTotal("100, 200, 300")).toBe(600);
  });

  it("handles empty string", () => {
    expect(calculateTotal("")).toBe(0);
  });

  it("handles invalid inputs", () => {
    expect(calculateTotal("abc,100,def")).toBe(0);
  });

  it("handles trailing comma", () => {
    expect(calculateTotal("100,200,")).toBe(300);
  });

  it("handles decimal numbers", () => {
    expect(calculateTotal("10.5,20.25,30.25")).toBeCloseTo(61.0);
  });

  it("handles newline-separated input", () => {
    expect(calculateTotal("100\n200\n300")).toBe(600);
  });

  it("handles mix of commas and newlines", () => {
    expect(calculateTotal("100,200\n300")).toBe(600);
  });

  it("returns 0 if all values are invalid", () => {
    expect(calculateTotal("abc,def,ghi")).toBe(0);
  });

  it("handles negative numbers", () => {
    expect(calculateTotal("100,-50,25")).toBe(75);
  });

  it("ignores extra whitespace/newlines", () => {
    expect(calculateTotal("  100 , \n 200 , 300  ")).toBe(600);
  });

  it("handles very large numbers", () => {
    expect(calculateTotal("1000000000,2000000000")).toBe(3000000000);
  });

  it("handles single number", () => {
    expect(calculateTotal("42")).toBe(42);
  });

});