import type { Day, Log } from "./types";

export const STORE = "content-planner-v1";
export const emptyDay = (): Day => ({
  title: "", platform: "Instagram", status: "Idea", caption: "", notes: "", image: "",
  stats: { views: "", likes: "", comments: "", shares: "", saves: "" },
});
export const emptyLog = (): Log => ({ skill: "", app: "CapCut", usedFor: "", nextTime: "", confidence: 0, ticked: [] });

export const STATUS: Record<string, string> = { Idea: "#c9b8e8", Filming: "#f3d27a", Editing: "#f0a9b4", Scheduled: "#9fc3e0", Posted: "#9dbf94" };
export const SKILLS: Record<string, string[]> = {
  Editing: ["Keyframes", "Cutting", "Transitions", "Captions", "Text masking", "Speed ramping", "Match cuts"],
  Visual: ["Text animation", "Overlays", "Colour grading", "Freeze frames", "Filters", "Blur / masking", "Aspect ratios"],
  Audio: ["Beat syncing", "SFX", "Voiceover", "Audio mixing", "Noise reduction", "Music fades", "Volume envelopes"],
  Effects: ["Motion tracking", "Green screen", "Adjustment layers", "Dynamic text", "Templates", "Slow motion", "Reverse"],
};

export const PLATFORMS = ["Instagram", "TikTok", "YouTube", "LinkedIn", "Pinterest"];
export const isWebLink = (u: unknown): u is string => typeof u === "string" && /^https?:\/\//i.test(u);
