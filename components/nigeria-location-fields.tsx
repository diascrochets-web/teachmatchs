"use client";

import { useCallback, useState } from "react";
import { GooglePlaceTownField } from "@/components/google-place-town-field";
import { getLgasForState, NIGERIAN_STATES } from "@/lib/nigeria-locations";

type Props = {
  initialState?: string;
  initialLga?: string;
  initialCity?: string;
};

function normalizeState(value: string) {
  const normalized = value.trim().toLowerCase();
  if (["fct", "abuja", "fct (abuja)", "federal capital territory"].includes(normalized)) {
    return "Federal Capital Territory";
  }
  return NIGERIAN_STATES.find((item) => item.name.toLowerCase() === normalized)?.name ?? "";
}

export function NigeriaLocationFields({ initialState = "", initialLga = "", initialCity = "" }: Props) {
  const [state, setState] = useState(normalizeState(initialState));
  const [lga, setLga] = useState(initialLga);
  const lgas = getLgasForState(state);

  const applyDetectedArea = useCallback((detectedState: string, detectedLga: string) => {
    const matchedState = normalizeState(detectedState);
    if (matchedState) {
      setState(matchedState);
      const matchedLga = getLgasForState(matchedState).find(
        (item) => item.toLowerCase() === detectedLga.trim().toLowerCase(),
      );
      setLga(matchedLga ?? "");
    }
  }, []);

  return (
    <>
      <div className="form-row nigeria-location-row">
        <div className="form-field">
          <label htmlFor="state">State or territory</label>
          <select
            id="state"
            name="state"
            value={state}
            onChange={(event) => {
              setState(event.target.value);
              setLga("");
            }}
            required
          >
            <option value="" disabled>Select a state</option>
            {NIGERIAN_STATES.map((item) => <option key={item.name} value={item.name}>{item.label}</option>)}
          </select>
        </div>
        <div className="form-field">
          <label htmlFor="lga">Local Government Area</label>
          <select id="lga" name="lga" value={lga} onChange={(event) => setLga(event.target.value)} required disabled={!state}>
            <option value="" disabled>{state ? "Select an LGA" : "Choose a state first"}</option>
            {lgas.map((item) => <option key={item} value={item}>{item}</option>)}
          </select>
        </div>
      </div>
      <div className="form-field nigeria-town-field">
        <label htmlFor="city">Town, street, or neighborhood</label>
        <GooglePlaceTownField onAreaDetected={applyDetectedArea} initialValue={initialCity} />
        {!process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY && (
          <small className="form-field-hint">Enter your town manually. Google suggestions can be enabled with a restricted Maps key.</small>
        )}
      </div>
    </>
  );
}
