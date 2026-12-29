import { describe, expect, it } from "vitest";
import { emptyDay } from "../constants";
import { fetchAllVideos, mergeVideos, shortTitle } from "./tiktok";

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

describe("pagination", () => {
  it("follows the cursor until there are no more pages", async () => {
    const asked: (number | undefined)[] = [];
    const all = await fetchAllVideos(async (cursor) => {
      asked.push(cursor);
      return cursor ? { videos: [{ ...video, id: "2" }], cursor: 50, has_more: false } : { videos: [video], cursor: 100, has_more: true };
    });
    expect(all.map((v) => v.id)).toEqual(["1", "2"]);
    expect(asked).toEqual([undefined, 100]);
  });
});

describe("titles", () => {
  it("cuts at the first #, ! or full stop", () => {
    expect(shortTitle("A date for every month! #funactivities")).toBe("A date for every month!");
    expect(shortTitle("Pasta night. So good")).toBe("Pasta night");
    expect(shortTitle("Book swap #books")).toBe("Book swap");
    expect(shortTitle("3.5 hours of editing")).toBe("3.5 hours of editing");
    expect(shortTitle("#onlyhashtags")).toBe("");
  });
  it("shortens long titles at a whole word", () => {
    expect(shortTitle("Save these for when you’re bored and don’t know what to do 💛")).toBe("Save these for when you’re bored and…");
  });
});