import { SKILLS } from "../constants";
import { TextField } from "./Fields";
import type { Log } from "../types";

type Props = { log: Log; videoNo: number; onChange: (log: Log) => void; onRemove: () => void };

export default function SkillsLog({ log, videoNo, onChange, onRemove }: Props) {
  const setLog = (patch: Partial<Log>) => onChange({ ...log, ...patch });
  return (
              <section>
                <h3>Video {String(videoNo).padStart(2, "0")}: what I learnt</h3>
                <TextField label="New skill" value={log.skill} onChange={(skill) => setLog({ skill })} />
                <TextField label="App / software" value={log.app} onChange={(app) => setLog({ app })} />
                <TextField label="Used for" value={log.usedFor} onChange={(usedFor) => setLog({ usedFor })} rows={2} />
                <div>Confidence{" "}
                  {[1, 2, 3, 4, 5].map((n) => (
                    <button key={n} className={"dot" + (n <= log.confidence ? " on" : "")}
                      aria-label={`Confidence ${n} of 5`} aria-pressed={n === log.confidence}
                      onClick={() => setLog({ confidence: n })} />
                  ))}
                </div>
                <TextField label="Next time" value={log.nextTime} onChange={(nextTime) => setLog({ nextTime })} rows={2} />
                {Object.entries(SKILLS).map(([group, list]) => (
                  <details key={group}>
                    <summary>{group} skills</summary>
                    {list.map((s) => (
                      <label key={s} className="tick">
                        <input type="checkbox" checked={log.ticked.includes(s)}
                          onChange={(e) => setLog({ ticked: e.target.checked ? [...log.ticked, s] : log.ticked.filter((x) => x !== s) })} />
                        {s}
                      </label>
                    ))}
                  </details>
                ))}
                <button onClick={() => window.confirm("Remove this skills log?") && onRemove()}>Remove skills log</button>
              </section>
  );
}
