import { useState } from "react";
import type { Days } from "../types";
import { mergeVideos } from "../utils/tiktok";

export default function TikTokSync({ days, replaceAll }: { days: Days; replaceAll: (days: Days) => void }) {
  const [message, setMessage] = useState("");

  const sync = async () => {
    setMessage("Syncing…");
    try {
      const res = await fetch("/api/videos");
      if (res.status === 401) return setMessage("Connect your account first.");
      if (!res.ok) throw new Error();
      const videos = await res.json();
      replaceAll(mergeVideos(days, videos));
      setMessage(`Synced ${videos.length} videos.`);
    } catch {
      setMessage("Couldn't sync. This only works on your Vercel site.");
    }
  };

  return (
    <div className="holidays">
      <a href="/api/login">Connect account →</a>
      <button onClick={sync} disabled={message === "Syncing…"}>Sync posts ↻</button>
      <span role="status">{message}</span>
    </div>
  );
}
