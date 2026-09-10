import { describe, expect, it } from "vitest";
import { temperatureUnitParam, windSpeedUnitParam, windUnitLabel } from "./units";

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
});
