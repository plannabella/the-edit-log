import { shrink } from "../utils/images";
import { UploadButton } from "./Fields";
import type { Day } from "../types";

type Props = { day: Day; update: (patch: Partial<Day>) => void; onError: (message: string) => void };

export default function Thumbnail({ day, update, onError }: Props) {
  const upload = async (file?: File) => {
    if (!file) return;
    try { update({ image: await shrink(file) }); }
    catch { onError("That image couldn't be read. Try a JPG or PNG."); }
  };

  return (
            <div className="hero">
              <div className="frame">
                <div className="shot">
                  {day.image ? <img src={day.image} alt="Thumbnail" /> : <UploadButton label="Upload thumbnail" onFiles={([file]) => upload(file)} />}
                  {day.image && <button className="x" aria-label="Remove thumbnail" title="Remove" onClick={() => update({ image: "" })}>×</button>}
                </div>
              </div>
              <textarea className="title" aria-label="Video title" placeholder="TITLE" rows={Math.max(1, Math.ceil(day.title.length / 11))} value={day.title} onChange={(e) => update({ title: e.target.value })} />
            </div>
  );
}
