import { describe, expect, it } from "vitest";
import { formatCountdown, formatDuration } from "./format";

describe("formatDuration", () => {
  it("formats whole hours", () => {
    expect(formatDuration(3600)).toBe("1h 0m");
  });

  it("formats hours and minutes", () => {
    expect(formatDuration(3600 * 2 + 60 * 30)).toBe("2h 30m");
  });
});

describe("formatCountdown", () => {
  it("shows only minutes under an hour", () => {
    expect(formatCountdown(20 * 60)).toBe("20 min");
  });

  it("shows hours and minutes past an hour", () => {
    expect(formatCountdown(2 * 3600 + 14 * 60)).toBe("2 h 14 min");
  });

  it("never goes negative", () => {
    expect(formatCountdown(-500)).toBe("0 min");
  });
});
