import nigeriaLgas from "@/lib/nigeria-lga-data.json";

/**
 * Administrative areas from Nigeria Administrative Divisions (Open Admin Data),
 * CC BY 4.0, updated 2026-06-01.
 * Source: https://github.com/open-admin-data/nigeria-administrative-divisions
 */
const lgasByState = nigeriaLgas as Record<string, string[]>;

export const NIGERIAN_STATES = Object.keys(lgasByState).map((name) => ({
  name,
  label: name === "Federal Capital Territory" ? "FCT (Abuja)" : name,
}));

export function getLgasForState(state: string) {
  const canonicalState = state === "FCT Abuja" || state === "FCT (Abuja)"
    ? "Federal Capital Territory"
    : state === "Nasarawa"
      ? "Nasarawa"
      : state;
  return lgasByState[canonicalState] ?? [];
}

export function isValidNigeriaLocation(state: string, lga: string) {
  return NIGERIAN_STATES.some((item) => item.name === state || (item.name === "Federal Capital Territory" && state === "FCT Abuja"))
    && getLgasForState(state).includes(lga);
}
