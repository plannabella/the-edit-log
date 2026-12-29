import { STATUS } from "../constants";
import { keyOf } from "../utils/dates";
import { postsOn } from "../utils/posts";
import type { Days } from "../types";

type Props = { holidays: Record<string, string>; month: Date; days: Days; onOpen: (date: string) => void; move: (from: string, date: string) => void };

export default function Calendar({ month, days, holidays, onOpen, move }: Props) {
  const y = month.getFullYear(), m = month.getMonth();
  const lead = month.getDay();
  const count = new Date(y, m + 1, 0).getDate();
  const cells = Array.from({ length: Math.ceil((lead + count) / 7) * 7 }, (_, i) =>
    i >= lead && i < lead + count ? i - lead + 1 : null);

  return (
      <div className="grid">
        {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((d) => <b key={d}>{d}</b>)}
        {cells.map((n, i) => {
          if (!n) return <div key={i} className="cell" />;
          const date = keyOf(y, m, n), ids = postsOn(days, date);
        const openFirst = () => onOpen(ids[0] ?? date);
        return (
          <div key={date} className="cell" onClick={openFirst}
            onDragOver={(e) => e.preventDefault()}
            onDrop={(e) => { e.preventDefault(); move(e.dataTransfer.getData("text/plain"), date); }}>
            <button className="date" aria-label={`Plan ${date}`}>
              {n}{ids.map((id) => <i key={id} title={days[id].status} style={{ background: STATUS[days[id].status] }} />)}
            </button>
            {holidays[date] && <em>{holidays[date]}</em>}
            {ids.map((id) => {
              const d = days[id];
              return (
                <button key={id} className="post" draggable aria-label={`Open ${d.title || "untitled post"}, ${d.status}`}
                  onDragStart={(e) => e.dataTransfer.setData("text/plain", id)}
                  onClick={(e) => { e.stopPropagation(); onOpen(id); }}>
                  {d.image && <img src={d.image} alt="" draggable={false} />}
                  <em>{d.title || "Untitled"}</em>
                </button>
              );
            })}
          </div>
        );
        })}
      </div>
  );
}
