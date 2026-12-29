import { describe, expect, it } from "vitest";
import { emptyDay } from "../constants";
import { mergeVideos } from "./tiktok";

const video = { id: "1", title: "Pasta", create_time: Date.UTC(2027, 0, 5, 12) / 1000, view_count: 100, like_count: 4, comment_count: 1, share_count: 2 };

describe("TikTok sync", () => {
  it("fills a planned TikTok post and keeps typed saves", () => {
    const planned = { ...emptyDay(), platform: "TikTok", title: "My title" };
    planned.stats.saves = "9";
    const result = mergeVideos({ "2027-01-05": planned }, [video]);
    expect(Object.keys(result)).toEqual(["2027-01-05"]);
    expect(result["2027-01-05"].title).toBe("My title");
    expect(result["2027-01-05"].stats).toMatchObject({ views: "100", saves: "9" });
  });
  it("doesn't add duplicates when synced twice", () => {
    expect(Object.keys(mergeVideos(mergeVideos({}, [video]), [video]))).toHaveLength(1);
  });
});
