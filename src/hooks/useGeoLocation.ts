import { useCallback, useState } from "react";

export type GeoPos = { lat: number; lng: number };
export type GeoState = "idle" | "asking" | "granted" | "denied" | "unsupported";

/** The visitor's approximate position, asked for only when `locate()` is called. */
export const useGeoLocation = () => {
  const [pos, setPos] = useState<GeoPos | null>(null);
  const [state, setState] = useState<GeoState>("idle");

  const locate = useCallback(() => {
    if (typeof navigator === "undefined" || !("geolocation" in navigator)) {
      setState("unsupported");
      return;
    }
    setState("asking");
    navigator.geolocation.getCurrentPosition(
      (p) => {
        setPos({ lat: p.coords.latitude, lng: p.coords.longitude });
        setState("granted");
      },
      () => setState("denied"),
      { enableHighAccuracy: false, timeout: 15000, maximumAge: 10 * 60 * 1000 },
    );
  }, []);

  return { pos, state, locate };
};
