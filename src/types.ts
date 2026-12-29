export type Log = { skill: string; app: string; usedFor: string; nextTime: string; confidence: number; ticked: string[] };
export type Stats = { views: string; likes: string; comments: string; shares: string; saves: string };
export type Day = { title: string; platform: string; status: string; caption: string; notes: string; image: string; stats: Stats; log?: Log; inspoImages?: string[]; inspoLinks?: string[]; tiktokId?: string };
export type Days = Record<string, Day>;
