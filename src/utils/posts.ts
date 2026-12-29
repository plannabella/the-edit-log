import type { Days } from "../types";

// A post's id is its date, plus "#2", "#3"... for extra posts that day
export const dateOf = (id: string) => id.slice(0, 10);
export const postsOn = (days: Days, date: string) => Object.keys(days).filter((id) => dateOf(id) === date).sort();
export function freeId(days: Days, date: string) {
  let id = date;
  for (let n = 2; days[id]; n++) id = `${date}#${n}`;
  return id;
}
