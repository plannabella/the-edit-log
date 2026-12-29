import { keyOf } from "../utils/dates";
import { interactions, num, rateOf } from "../utils/stats";
import type { Days } from "../types";

export default function RoundUp({ month, days }: { month: Date; days: Days }) {
  const y = month.getFullYear(), m = month.getMonth();
  const prefix = keyOf(y, m, 1).slice(0, 7);
  const posts = Object.entries(days).filter(([k]) => k.startsWith(prefix)).map(([, d]) => d);
  const measured = posts.filter((d) => num(d.stats.views) > 0);
  const totalViews = measured.reduce((t, d) => t + num(d.stats.views), 0);
  const average = totalViews ? (measured.reduce((t, d) => t + interactions(d), 0) / totalViews) * 100 : 0;
  const best = [...measured].sort((a, b) => rateOf(b) - rateOf(a))[0];
  const learnt = Array.from(new Map(posts.flatMap((d) => d.log ? [d.log.skill.trim(), ...d.log.ticked] : []).filter(Boolean).map((x) => [x.toLowerCase(), x])).values());

  return (
    <>
      <h3>{month.toLocaleString("en-GB", { month: "long" })} round-up</h3>
      <div className="stats">
        <div><strong>{totalViews.toLocaleString("en-GB")}</strong>total views</div>
        <div><strong>{average.toFixed(2)}%</strong>average engagement</div>
        <div>
          {best?.image && <img src={best.image} alt="" />}
          <strong>{best ? best.title || "Untitled" : "None yet"}</strong>
          {best ? `best video, ${rateOf(best).toFixed(2)}% engagement` : "add views to a post to find your best video"}
        </div>
        <div><strong>{learnt.length}</strong>{learnt.length ? "skills learnt: " + learnt.join(", ") : "skills learnt"}</div>
      </div>
    </>
  );
}
