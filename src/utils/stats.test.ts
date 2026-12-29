import { describe, expect, it } from "vitest";
import { emptyDay } from "../constants";
import { interactions, num, rateOf } from "./stats";

const post = (stats: Partial<ReturnType<typeof emptyDay>["stats"]>) => {
  const day = emptyDay();
  return { ...day, stats: { ...day.stats, ...stats } };
};

describe("engagement sums", () => {
  it("treats empty, negative or invalid input as 0", () => {
    expect([num(""), num("-5"), num("abc"), num("12")]).toEqual([0, 0, 0, 12]);
  });
  it("adds likes, comments, shares and saves", () => {
    expect(interactions(post({ likes: "10", comments: "2", shares: "3", saves: "5" }))).toBe(20);
  });
  it("divides interactions by views", () => {
    expect(rateOf(post({ views: "200", likes: "10" }))).toBe(5);
  });
  it("returns 0 when there are no views", () => {
    expect(rateOf(post({ likes: "10" }))).toBe(0);
  });
});
