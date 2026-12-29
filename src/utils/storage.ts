import { STORE, emptyDay, emptyLog, isWebLink } from "../constants";
import type { Days } from "../types";

// Checks saved or restored data and fills in anything missing. Throws if it isn't planner data.
export function parseDays(json: string): Days {
  const data = JSON.parse(json);
  if (!data || typeof data !== "object" || Array.isArray(data)) throw new Error("Not planner data");
  const clean: Days = {};
  for (const [key, v] of Object.entries(data as Days)) {
    if (!/^\d{4}-\d{2}-\d{2}(#\d+)?$/.test(key) || !v?.stats) throw new Error("Not planner data");
    const base = emptyDay();
    clean[key] = {
      ...base, ...v,
      stats: { ...base.stats, ...v.stats },
      log: v.log && { ...emptyLog(), ...v.log },
      inspoImages: v.inspoImages ?? [],
      inspoLinks: (v.inspoLinks ?? []).filter(isWebLink),
    };
  }
  return clean;
}

export function loadDays(): { days: Days; failed: boolean } {
  try {
    const raw = localStorage.getItem(STORE);
    return { days: raw ? parseDays(raw) : {}, failed: false };
  } catch {
    return { days: {}, failed: true };
  }
}
