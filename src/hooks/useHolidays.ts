import { useEffect, useState } from "react";

// Public holidays from the free Nager.Date API: https://date.nager.at (no key needed)
type Holiday = { date: string; name: string; global: boolean; counties: string[] | null };

export const COUNTRIES: Record<string, string> = {
  GB: "UK (England)", US: "United States", IE: "Ireland", AU: "Australia",
  CA: "Canada", FR: "France", DE: "Germany", ES: "Spain",
};
const KEY = "content-planner-holidays";

function loadPrefs(): { on: boolean; country: string } {
  try { return { on: false, country: "GB", ...JSON.parse(localStorage.getItem(KEY) || "{}") }; }
  catch { return { on: false, country: "GB" }; }
}

export function useHolidays(year: number) {
  const [prefs, setPrefs] = useState(loadPrefs);
  const [holidays, setHolidays] = useState<Record<string, string>>({});
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    try { localStorage.setItem(KEY, JSON.stringify(prefs)); } catch { /* only a preference */ }
    setHolidays({});
    setFailed(false);
    if (!prefs.on) return;
    let current = true; // ignore replies that arrive after the month or country changes
    fetch(`https://date.nager.at/api/v3/PublicHolidays/${year}/${prefs.country}`)
      .then((res) => { if (!res.ok) throw new Error(); return res.json(); })
      .then((list: Holiday[]) => {
        if (!current) return;
        const shown = list.filter((h) => h.global || h.counties?.includes("GB-ENG"));
        setHolidays(Object.fromEntries(shown.map((h) => [h.date, h.name])));
      })
      .catch(() => current && setFailed(true));
    return () => { current = false; };
  }, [year, prefs]);

  return { prefs, setPrefs, holidays, failed };
}
