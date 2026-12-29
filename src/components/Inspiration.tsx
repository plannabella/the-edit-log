import { useState } from "react";
import { shrink } from "../utils/images";
import { UploadButton } from "./Fields";
import type { Day } from "../types";

type Props = { day: Day; change: (fn: (d: Day) => Partial<Day>) => void; onError: (message: string) => void };

export default function Inspiration({ day, change, onError }: Props) {
  const [link, setLink] = useState("");
  const [linkError, setLinkError] = useState("");
  const update = (patch: Partial<Day>) => change(() => patch);

  const addInspo = async (files: File[]) => {
    try {
      const added = await Promise.all(files.map(shrink));
      change((d) => ({ inspoImages: [...(d.inspoImages ?? []), ...added] }));
    } catch { onError("An image couldn't be read. Try JPG or PNG files."); }
  };

  const addLink = () => {
    const raw = link.trim();
    if (!raw) { setLinkError("Paste a link into the box first."); return; }
    const url = /^https?:\/\//i.test(raw) ? raw : "https://" + raw;
    if (!URL.canParse(url) || !new URL(url).hostname.includes(".")) { setLinkError("That doesn't look like a link. Try pasting the full address."); return; }
    setLinkError("");
    update({ inspoLinks: [...(day.inspoLinks ?? []), url] });
    setLink("");
  };

  return (
    <>
            <h3>Inspiration</h3>
            <UploadButton label="Upload" multiple onFiles={addInspo} />
            {!!day.inspoImages?.length && <div className="inspo">
              {day.inspoImages?.map((src, i) => (
                <figure key={i}>
                  <img src={src} alt={`Inspiration ${i + 1}`} />
                  <button className="x" title="Remove" aria-label={`Remove image ${i + 1}`} onClick={() => update({ inspoImages: day.inspoImages!.filter((_, x) => x !== i) })}>×</button>
                </figure>
              ))}
            </div>}
            <div className="row">
              <label className="f">Add a link
                <input value={link} placeholder="Paste a TikTok, Reel or Pinterest link" onChange={(e) => setLink(e.target.value)} onKeyDown={(e) => e.key === "Enter" && addLink()} />
              </label>
              <button className="plus" aria-label="Add link" title="Add link" onClick={addLink}>+</button>
            </div>
            {linkError && <p role="alert">{linkError}</p>}
            {day.inspoLinks?.map((url, i) => (
              <div key={i} className="link">
                <a href={url} target="_blank" rel="noopener noreferrer">{url}</a>
                <button className="x" title="Remove" aria-label={`Remove link ${i + 1}`} onClick={() => update({ inspoLinks: day.inspoLinks!.filter((_, x) => x !== i) })}>×</button>
              </div>
            ))}
    </>
  );
}
