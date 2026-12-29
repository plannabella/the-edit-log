import { interactions, num, rateOf } from "../utils/stats";
import { TextField } from "./Fields";
import type { Day, Stats } from "../types";

export default function Performance({ day, update }: { day: Day; update: (patch: Partial<Day>) => void }) {
  const views = num(day.stats.views);
  const actions = interactions(day);
  return (
    <>
            <h3>Performance</h3>
            <div className="row">
              {(["views", "likes", "comments", "shares", "saves"] as (keyof Stats)[]).map((s) => (
                <TextField key={s} type="number" label={s[0].toUpperCase() + s.slice(1)} value={day.stats[s]}
                  onChange={(v) => update({ stats: { ...day.stats, [s]: v } })} />
              ))}
            </div>
            <div className="rate">
              <strong>{views ? rateOf(day).toFixed(2) + "%" : "0%"}</strong>
              {views ? `engagement rate: ${actions} interactions from ${views} views` : "Enter views to calculate engagement"}
            </div>
    </>
  );
}
