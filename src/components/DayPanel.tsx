import { useEffect, useState } from "react";
import { PLATFORMS, STATUS, emptyDay, emptyLog } from "../constants";
import type { usePlanner } from "../hooks/usePlanner";
import { dateOf, freeId, postsOn } from "../utils/posts";
import type { Day } from "../types";
import { SelectField, TextField } from "./Fields";
import Thumbnail from "./Thumbnail";
import Inspiration from "./Inspiration";
import Performance from "./Performance";
import SkillsLog from "./SkillsLog";

type Props = { id: string; planner: ReturnType<typeof usePlanner>; onClose: () => void; onOpen: (id: string) => void };

export default function DayPanel({ id, planner, onClose, onOpen }: Props) {
  const { days, error, setError, change, move, remove } = planner;
  const [moveDate, setMoveDate] = useState("");
  const date = dateOf(id);
  const day = days[id] ?? emptyDay();
  const saved = postsOn(days, date);
  const tabs = saved.includes(id) ? saved : [...saved, id];
  const update = (patch: Partial<Day>) => change(id, () => patch);
  const videoNo = Object.keys(days).filter((k) => days[k].log && k <= id).length;

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <div className="shade" onClick={onClose}>
      <aside role="dialog" aria-modal="true" onClick={(e) => e.stopPropagation()}>
        <header>
          <h2>{new Date(date + "T12:00").toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long" })}</h2>
          <button autoFocus onClick={onClose}>Done</button>
        </header>
        {error && <p role="alert">{error}</p>}
        <div className="row">
          {tabs.map((t, i) => (
            <button key={t} className={t === id ? "add" : ""} aria-pressed={t === id} onClick={() => onOpen(t)}>Post {i + 1}</button>
          ))}
          {days[id] && <button onClick={() => onOpen(freeId(days, date))}>+ Add post</button>}
        </div>
        <Thumbnail day={day} update={update} onError={setError} />
        <div className="row">
          <SelectField label="Platform" value={day.platform} options={PLATFORMS} onChange={(platform) => update({ platform })} />
          <SelectField label="Status" value={day.status} options={Object.keys(STATUS)} onChange={(status) => update({ status })} />
        </div>
        <TextField label="Caption and hashtags" rows={3} value={day.caption} onChange={(caption) => update({ caption })} />
        <TextField label="Planning notes: hook, shot list, audio" rows={6} value={day.notes} onChange={(notes) => update({ notes })} />
        <Inspiration day={day} change={(fn) => change(id, fn)} onError={setError} />
        <Performance day={day} update={update} />
        {day.log ? (
          <SkillsLog log={day.log} videoNo={videoNo} onChange={(log) => update({ log })} onRemove={() => update({ log: undefined })} />
        ) : (
          <button className="add" onClick={() => update({ log: emptyLog() })}>Add skills log</button>
        )}
        {days[id] && (
          <div className="row">
            <TextField label="Move to another date" type="date" value={moveDate} onChange={setMoveDate} />
            <button className="go" onClick={() => { const to = move(id, moveDate); if (to) onOpen(to); }}>Move</button>
          </div>
        )}
        <button onClick={() => {
          if (!window.confirm("Delete this post?")) return;
          remove(id);
          onClose();
        }}>Delete post</button>
      </aside>
    </div>
  );
}
