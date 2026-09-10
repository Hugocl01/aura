/**
 * Sistema de unidades elegido por la persona usuaria. La conversión real la hace
 * Open-Meteo: le pasamos estos parámetros y devuelve ya los valores en °C/°F y
 * km/h · mph. Aquí solo traducimos la preferencia a los nombres que espera la API.
 */
export type UnitSystem = "metric" | "imperial";

/** Valor del parámetro `temperature_unit` de Open-Meteo. */
export function temperatureUnitParam(system: UnitSystem) {
  return system === "imperial" ? "fahrenheit" : "celsius";
}

/** Valor del parámetro `wind_speed_unit` de Open-Meteo. */
export function windSpeedUnitParam(system: UnitSystem) {
  return system === "imperial" ? "mph" : "kmh";
}

/** Etiqueta de unidad de viento para mostrar junto al valor. */
export function windUnitLabel(system: UnitSystem) {
  return system === "imperial" ? "mph" : "km/h";
}
