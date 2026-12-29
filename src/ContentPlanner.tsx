import { useCallback, useState } from "react";
import { COUNTRIES, useHolidays } from "./hooks/useHolidays";
import { usePlanner } from "./hooks/usePlanner";
import Calendar from "./components/Calendar";
import RoundUp from "./components/RoundUp";
import Footer from "./components/Footer";
import TikTokSync from "./components/TikTokSync";
import DayPanel from "./components/DayPanel";
import "./styles.css";

export default function ContentPlanner() {
  const planner = usePlanner();
  const [month, setMonth] = useState(() => new Date(new Date().getFullYear(), new Date().getMonth(), 1));
  const [open, setOpen] = useState<string | null>(null);
  const close = useCallback(() => setOpen(null), []);
  const y = month.getFullYear(), m = month.getMonth();

  const { prefs, setPrefs, holidays, failed } = useHolidays(y);

  return (
    <div className="cp">
    <nav className="menu" aria-label="Planner settings">
      <p className="brand"><strong>The Edit Log</strong> Plan your videos, track how they do, and note what you learn</p>
      <h4>Calendar</h4>
      <div className="holidays">
        <label><input type="checkbox" role="switch" checked={prefs.on} onChange={(e) => setPrefs({ ...prefs, on: e.target.checked })} /> Holidays</label>
        <select aria-label="Holiday country" value={prefs.country} disabled={!prefs.on} onChange={(e) => setPrefs({ ...prefs, country: e.target.value })}>
          {Object.entries(COUNTRIES).map(([code, name]) => <option key={code} value={code}>{name}</option>)}
        </select>
        {failed && <span role="alert">Couldn't load holidays.</span>}
      </div>
      <h4>TikTok</h4>
      <TikTokSync days={planner.days} replaceAll={planner.replaceAll} />
    </nav>
    <main>
      <header>
        <h1>{month.toLocaleString("en-GB", { month: "short" })} <small>{y}</small></h1>
        <nav>
          <button onClick={() => setMonth(new Date(y, m - 1, 1))}>Previous</button>
          <button onClick={() => setMonth(new Date(y, m + 1, 1))}>Next</button>
        </nav>
      </header>
      {planner.error && <p role="alert">{planner.error}</p>}

<div className="layout">
      <div>
      <Calendar holidays={holidays} month={month} days={planner.days} onOpen={setOpen} move={planner.move} />
      </div>
      <div className="side">
      <RoundUp month={month} days={planner.days} />
      <Footer days={planner.days} replaceAll={planner.replaceAll} />
      </div>
      </div>
      {open && (
        <DayPanel key={open} id={open} planner={planner} onClose={close}
          onOpen={(id) => { setMonth(new Date(+id.slice(0, 4), +id.slice(5, 7) - 1, 1)); setOpen(id); }} />
      )}
    </main>
    </div>
  );
}
