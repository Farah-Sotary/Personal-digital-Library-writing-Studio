import { useEffect, useState } from "react";

export const SLOT_MS = 10 * 60 * 1000;
const TIMES = ["dawn", "day", "dusk", "night"];
const WEATHERS = ["clear", "clouds", "rain", "fog", "snow"];

function read() {
  const now = Date.now();
  const slot = Math.floor(now / SLOT_MS);
  return {
    slot,
    timeOfDay: TIMES[slot % TIMES.length],
    weather: WEATHERS[(slot * 3 + 2) % WEATHERS.length],
    msLeft: SLOT_MS - (now % SLOT_MS),
  };
}

/** Time of day and weather shift together every 10 minutes. */
export function useDayCycle() {
  const [state, setState] = useState(read);

  useEffect(() => {
    const id = setInterval(() => setState(read()), 1000);
    return () => clearInterval(id);
  }, []);

  return state;
}

export function formatCountdown(ms) {
  const total = Math.max(0, Math.round(ms / 1000));
  const m = String(Math.floor(total / 60)).padStart(2, "0");
  const s = String(total % 60).padStart(2, "0");
  return `${m}:${s}`;
}