import { emptyDay } from "../constants";
import type { Days } from "../types";
import { keyOf } from "./dates";
import { freeId, postsOn } from "./posts";

export type Video = { id: string; title?: string; create_time: number; view_count: number; like_count: number; comment_count: number; share_count: number };

// Cuts at the first "#", "!" or "." (a full stop inside a number like 3.5 doesn't count)
export function shortTitle(text = "") {
  const cut = text.split("#")[0].match(/^.*?(!|\.(?=\s|$)|$)/s)![0].replace(/\.$/, "").trim();
  if (cut.length <= 40) return cut;
  return cut.slice(0, 41).replace(/\s+\S*$/, "").slice(0, 40) + "…";
}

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
      // A title you've typed is kept; an untouched one from an earlier sync is tidied
      title: !post.title || post.title === (v.title ?? "").slice(0, 40) ? shortTitle(v.title) : post.title,
      caption: post.caption || (v.title ?? ""),
      stats: { ...post.stats, views: String(v.view_count), likes: String(v.like_count), comments: String(v.comment_count), shares: String(v.share_count) },
    };
  }
  return next;
}

type Page = { videos: Video[]; cursor: number; has_more: boolean };

// Pagination: keep asking for the next page until TikTok says there are no more
export async function fetchAllVideos(getPage: (cursor?: number) => Promise<Page>, onProgress?: (count: number) => void) {
  const all: Video[] = [];
  let cursor: number | undefined;
  for (;;) {
    const page = await getPage(cursor);
    all.push(...page.videos);
    onProgress?.(all.length);
    // The second check stops an endless loop if the bookmark ever fails to move
    if (!page.has_more || page.cursor === cursor) return all;
    cursor = page.cursor;
  }
}