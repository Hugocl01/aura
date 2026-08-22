import { describe, expect, it } from "vitest";
import { beaufortKey, degreesToCompass, formatDuration, uvDescriptor } from "./format";

describe("beaufortKey", () => {
  it("classifies calm winds", () => {
    expect(beaufortKey(0)).toBe("beaufort.calm");
  });

  it("classifies extreme winds as hurricane", () => {
    expect(beaufortKey(150)).toBe("beaufort.hurricane");
  });

  it("never decreases in intensity as wind speed increases", () => {
    const scale = [
      "beaufort.calm", "beaufort.lightAir", "beaufort.lightBreeze", "beaufort.gentleBreeze",
      "beaufort.moderateBreeze", "beaufort.freshBreeze", "beaufort.strongBreeze", "beaufort.nearGale",
      "beaufort.gale", "beaufort.strongGale", "beaufort.storm", "beaufort.violentStorm", "beaufort.hurricane",
    ];
    let lastIndex = -1;
    for (let speed = 0; speed <= 130; speed += 5) {
      const index = scale.indexOf(beaufortKey(speed));
      expect(index).toBeGreaterThanOrEqual(lastIndex);
      lastIndex = index;
    }
  });
});

describe("degreesToCompass", () => {
  it("maps 0 to N", () => {
    expect(degreesToCompass(0, "es")).toBe("N");
  });

  it("maps 90 to E", () => {
    expect(degreesToCompass(90, "es")).toBe("E");
  });

  it("maps 180 to S", () => {
    expect(degreesToCompass(180, "es")).toBe("S");
  });

  it("wraps 360 back to N", () => {
    expect(degreesToCompass(360, "es")).toBe("N");
  });

  it("uses locale-specific abbreviations for southwest", () => {
    expect(degreesToCompass(225, "es")).toBe("SO");
    expect(degreesToCompass(225, "en")).toBe("SW");
  });
});

describe("formatDuration", () => {
  it("formats whole hours", () => {
    expect(formatDuration(3600)).toBe("1h 0m");
  });

  it("formats hours and minutes", () => {
    expect(formatDuration(3600 * 2 + 60 * 30)).toBe("2h 30m");
  });
});

describe("uvDescriptor", () => {
  it("labels low UV", () => {
    expect(uvDescriptor(1).key).toBe("uv.low");
  });

  it("labels extreme UV", () => {
    expect(uvDescriptor(12).key).toBe("uv.extreme");
  });
});
