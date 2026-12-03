"use client";

import { useEffect, useRef, useState } from "react";

type AddressComponent = { longText?: string; types: string[] };
type Place = {
  addressComponents?: AddressComponent[];
  displayName?: { text?: string };
  fetchFields(options: { fields: string[] }): Promise<void>;
};
type PlaceSelectEvent = Event & { placePrediction: { toPlace(): Place } };
type PlaceAutocompleteElement = HTMLElement & { includedRegionCodes?: string[]; placeholder?: string };
type GoogleMapsWindow = Window & {
  google?: {
    maps?: {
      importLibrary(name: "places"): Promise<{ PlaceAutocompleteElement: new (options?: object) => PlaceAutocompleteElement }>;
    };
  };
};

const mapsScriptId = "teachmatchs-google-maps-js";

function loadGoogleMaps(apiKey: string) {
  const existing = document.getElementById(mapsScriptId) as HTMLScriptElement | null;
  if ((window as GoogleMapsWindow).google?.maps?.importLibrary) return Promise.resolve();
  if (existing) {
    return new Promise<void>((resolve, reject) => {
      existing.addEventListener("load", () => resolve(), { once: true });
      existing.addEventListener("error", () => reject(new Error("Google Maps could not load.")), { once: true });
    });
  }

  return new Promise<void>((resolve, reject) => {
    const script = document.createElement("script");
    script.id = mapsScriptId;
    script.async = true;
    script.src = `https://maps.googleapis.com/maps/api/js?key=${encodeURIComponent(apiKey)}&v=weekly&loading=async`;
    script.onload = () => resolve();
    script.onerror = () => reject(new Error("Google Maps could not load."));
    document.head.appendChild(script);
  });
}

export function GooglePlaceTownField({
  id = "city",
  name = "city",
  initialValue = "",
  onAreaDetected,
}: {
  id?: string;
  name?: string;
  initialValue?: string;
  onAreaDetected?: (state: string, lga: string) => void;
}) {
  const mountRef = useRef<HTMLDivElement>(null);
  const [value, setValue] = useState(initialValue);
  const [usePlaces, setUsePlaces] = useState(false);
  const [placesError, setPlacesError] = useState(false);

  useEffect(() => {
    const apiKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY;
    if (!apiKey || !mountRef.current) return;

    let disposed = false;
    let autocomplete: PlaceAutocompleteElement | null = null;
    const selected = async (rawEvent: Event) => {
      const event = rawEvent as PlaceSelectEvent;
      const place = event.placePrediction.toPlace();
      await place.fetchFields({ fields: ["addressComponents", "displayName"] });
      if (disposed) return;

      const components = place.addressComponents ?? [];
      const componentValue = (...types: string[]) => components.find((item) => types.some((type) => item.types.includes(type)))?.longText ?? "";
      const city = componentValue("locality", "postal_town", "sublocality_level_1") || place.displayName?.text || "";
      const state = componentValue("administrative_area_level_1");
      const lga = componentValue("administrative_area_level_2");
      setValue(city);
      setUsePlaces(true);
      setPlacesError(false);
      onAreaDetected?.(state, lga);
    };

    void loadGoogleMaps(apiKey)
      .then(async () => {
        const maps = (window as GoogleMapsWindow).google?.maps;
        if (!maps?.importLibrary || disposed) throw new Error("Places is unavailable.");
        const { PlaceAutocompleteElement: PlaceAutocomplete } = await maps.importLibrary("places");
        if (disposed || !mountRef.current) return;
        autocomplete = new PlaceAutocomplete({});
        autocomplete.includedRegionCodes = ["ng"];
        autocomplete.placeholder = "Enter a town, street, or neighborhood";
        autocomplete.addEventListener("gmp-select", selected);
        mountRef.current.replaceChildren(autocomplete);
        setUsePlaces(true);
      })
      .catch(() => {
        if (!disposed) setPlacesError(true);
      });

    return () => {
      disposed = true;
      autocomplete?.removeEventListener("gmp-select", selected);
      autocomplete?.remove();
    };
  }, [onAreaDetected]);

  return <>
    <input type="hidden" name={name} value={value} required />
    <div ref={mountRef} className="google-place-field-mount" hidden={!usePlaces} />
    <input id={id} maxLength={80} value={value} onChange={(event) => setValue(event.target.value)} required placeholder={usePlaces ? "Or enter a town manually, e.g. Ikeja" : "e.g. Ikeja"} autoComplete="address-level2" />
    {placesError && <small className="form-field-hint">Google suggestions are unavailable right now. Enter your town or city manually.</small>}
  </>;
}
