export type UnitSystem = "metric" | "imperial";

export function temperatureUnitParam(system: UnitSystem) {
  return system === "imperial" ? "fahrenheit" : "celsius";
}

export function windSpeedUnitParam(system: UnitSystem) {
  return system === "imperial" ? "mph" : "kmh";
}

export function windUnitLabel(system: UnitSystem) {
  return system === "imperial" ? "mph" : "km/h";
}

export function toKmh(speed: number, system: UnitSystem) {
  return system === "imperial" ? speed * 1.60934 : speed;
}
