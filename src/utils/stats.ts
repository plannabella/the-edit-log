import type { Day } from "../types";

export const num = (s: string) => Math.max(0, Number(s) || 0);
export const interactions = (d: Day) => num(d.stats.likes) + num(d.stats.comments) + num(d.stats.shares) + num(d.stats.saves);
export const rateOf = (d: Day) => (num(d.stats.views) ? (interactions(d) / num(d.stats.views)) * 100 : 0);
