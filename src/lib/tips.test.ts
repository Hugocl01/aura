import { describe, expect, it } from "vitest";
import { getWeatherTip } from "./tips";

const base = {
  theme: "clear" as const,
  isDay: true,
  temperature: 20,
  precipitationProbability: 0,
  uvIndex: 3,
  windKmh: 10,
};

describe("getWeatherTip", () => {
  it("suggests an umbrella when it rains", () => {
    expect(getWeatherTip({ ...base, theme: "rain" })).toBe("tip.umbrella");
  });

  it("suggests an umbrella on high precipitation probability even if clear", () => {
    expect(getWeatherTip({ ...base, precipitationProbability: 60 })).toBe("tip.umbrella");
  });

  it("warns about sun protection on high UV during the day", () => {
    expect(getWeatherTip({ ...base, uvIndex: 8 })).toBe("tip.sunscreen");
  });

  it("does not warn about sun at night even with a high UV reading", () => {
    expect(getWeatherTip({ ...base, uvIndex: 8, isDay: false })).not.toBe("tip.sunscreen");
  });

  it("warns about heat on very hot days", () => {
    expect(getWeatherTip({ ...base, temperature: 35 })).toBe("tip.hydrate");
  });

  it("warns about cold on very cold days", () => {
    expect(getWeatherTip({ ...base, temperature: 2 })).toBe("tip.bundleUpCold");
  });

  it("suggests a walk on a mild, calm, clear day", () => {
    expect(getWeatherTip(base)).toBe("tip.niceWalk");
  });

  it("stays indoors during a thunderstorm regardless of other conditions", () => {
    expect(getWeatherTip({ ...base, theme: "thunderstorm", temperature: 20 })).toBe("tip.stayHome");
  });
});
