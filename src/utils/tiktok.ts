import { emptyDay } from "../constants";
import type { Days } from "../types";
import { keyOf } from "./dates";
import { freeId, postsOn } from "./posts";

export type Video = { id: string; title?: string; create_time: number; view_count: number; like_count: number; comment_count: number; share_count: number };

// Updates matching posts, or adds a new one on the day the video went up
export function mergeVideos(days: Days, videos: Video[]): Days {
  const next = { ...days };
  for (const v of videos) {
    const posted = new Date(v.create_time * 1000);
    const date = keyOf(posted.getFullYear(), posted.getMonth(), posted.getDate());
    const id =
      Object.keys(next).find((k) => next[k].tiktokId === v.id) ??
      postsOn(next, date).find((k) => next[k].platform === "TikTok" && !next[k].tiktokId) ??
      freeId(next, date);
    const post = next[id] ?? emptyDay();
    next[id] = {
      ...post,
      tiktokId: v.id,
      platform: "TikTok",
      status: "Posted",
      title: post.title || (v.title ?? "").slice(0, 40),
      stats: { ...post.stats, views: String(v.view_count), likes: String(v.like_count), comments: String(v.comment_count), shares: String(v.share_count) },
    };
  }
  return next;
}
