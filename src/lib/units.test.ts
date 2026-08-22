import { describe, expect, it } from "vitest";
import { temperatureUnitParam, toKmh, windSpeedUnitParam, windUnitLabel } from "./units";

describe("units", () => {
  it("maps metric to celsius/kmh", () => {
    expect(temperatureUnitParam("metric")).toBe("celsius");
    expect(windSpeedUnitParam("metric")).toBe("kmh");
    expect(windUnitLabel("metric")).toBe("km/h");
  });

  it("maps imperial to fahrenheit/mph", () => {
    expect(temperatureUnitParam("imperial")).toBe("fahrenheit");
    expect(windSpeedUnitParam("imperial")).toBe("mph");
    expect(windUnitLabel("imperial")).toBe("mph");
  });

  it("converts mph to km/h", () => {
    expect(toKmh(10, "imperial")).toBeCloseTo(16.0934, 3);
  });

  it("leaves km/h unchanged for metric", () => {
    expect(toKmh(10, "metric")).toBe(10);
  });
});
