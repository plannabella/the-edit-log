import { useEffect, useState } from "react";
import { STORE, emptyDay } from "../constants";
import { dateOf, freeId } from "../utils/posts";
import { loadDays } from "../utils/storage";
import type { Day, Days } from "../types";

export function usePlanner() {
  const [initial] = useState(loadDays);
  const [days, setDays] = useState<Days>(initial.days);
  // If saved data couldn't be read, don't overwrite it
  const [locked, setLocked] = useState(initial.failed);
  const [error, setError] = useState("");

  useEffect(() => {
    if (locked) { setError("Your saved plans couldn't be read, so nothing is being saved. Restore a backup to carry on."); return; }
    try { localStorage.setItem(STORE, JSON.stringify(days)); setError(""); }
    catch { setError("Changes aren't being saved. Browser storage is full or blocked."); }
  }, [days, locked]);

  const change = (date: string, fn: (d: Day) => Partial<Day>) =>
    setDays((all) => {
      const d = all[date] ?? emptyDay();
      return { ...all, [date]: { ...d, ...fn(d) } };
    });

  // Moves a post to another date and returns its new id
  const move = (from: string, date: string) => {
    if (!date || dateOf(from) === date || !days[from]) return null;
    const to = freeId(days, date);
    setDays((all) => {
      const next = { ...all, [to]: all[from] };
      delete next[from];
      return next;
    });
    return to;
  };

  const remove = (date: string) => setDays((all) => { const next = { ...all }; delete next[date]; return next; });
  const replaceAll = (next: Days) => { setDays(next); setLocked(false); };

  return { days, error, setError, change, move, remove, replaceAll };
}
