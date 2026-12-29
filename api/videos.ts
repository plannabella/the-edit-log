// Returns your latest public videos and their counts
export async function GET(request: Request) {
  const token = request.headers.get("cookie")?.match(/tt_token=([^;]+)/)?.[1];
  if (!token) return Response.json({ error: "not_connected" }, { status: 401 });

  const fields = "id,title,create_time,view_count,like_count,comment_count,share_count";
  const res = await fetch(`https://open.tiktokapis.com/v2/video/list/?fields=${fields}`, {
    method: "POST",
    headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
    body: JSON.stringify({ max_count: 20 }),
  });
  const body = await res.json();
  if (!res.ok || !body.data?.videos) return Response.json({ error: "tiktok_error" }, { status: 502 });
  return Response.json(body.data.videos);
}
