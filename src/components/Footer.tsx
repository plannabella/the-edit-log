import { STATUS } from "../constants";
import { parseDays } from "../utils/storage";
import { UploadButton } from "./Fields";
import type { Days } from "../types";

export default function Footer({ days, replaceAll }: { days: Days; replaceAll: (days: Days) => void }) {
  const backup = () => {
    const url = URL.createObjectURL(new Blob([JSON.stringify(days)], { type: "application/json" }));
    const a = document.createElement("a");
    a.href = url;
    a.download = "the-edit-log-backup.json";
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  const restore = async (file?: File) => {
    if (!file) return;
    try {
      const clean = parseDays(await file.text());
      if (window.confirm("Replace everything in the planner with this backup?")) replaceAll(clean);
    } catch { window.alert("That file isn't a planner backup."); }
  };

  const unlocked = Array.from(new Set(Object.values(days).flatMap((d) => d.log?.ticked ?? [])));
  return (
      <footer>
        {Object.entries(STATUS).map(([s, c]) => <span key={s}><i style={{ background: c }} />{s}</span>)}
        <p>Skills unlocked: {unlocked.length ? unlocked.join(", ") : "tick a skill in any video log to add it here."}</p>
        <div className="row">
          <button onClick={backup}>Download backup</button>
          <UploadButton label="Restore backup" accept=".json,application/json" onFiles={([file]) => restore(file)} />
        </div>
      </footer>
  );
}
