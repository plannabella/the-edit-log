// TikTok returns here; swaps the code for an access token
export async function GET(request: Request) {
  const url = new URL(request.url);
  const code = url.searchParams.get("code");
  const state = url.searchParams.get("state");
  const saved = request.headers.get("cookie")?.match(/tt_state=([^;]+)/)?.[1];
  if (!code || !state || state !== saved) return new Response("Login failed. Go back and try again.", { status: 400 });

  const res = await fetch("https://open.tiktokapis.com/v2/oauth/token/", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      client_key: process.env.TIKTOK_CLIENT_KEY!,
      client_secret: process.env.TIKTOK_CLIENT_SECRET!,
      code,
      grant_type: "authorization_code",
      redirect_uri: process.env.TIKTOK_REDIRECT_URI!,
    }),
  });
  const data = await res.json();
  if (!data.access_token) return new Response("TikTok didn't give access. Check your keys and redirect URI.", { status: 400 });

  // HttpOnly: the token can't be read by code in the browser
  return new Response(null, {
    status: 302,
    headers: {
      Location: "/",
      "Set-Cookie": `tt_token=${data.access_token}; HttpOnly; Secure; SameSite=Lax; Path=/api; Max-Age=${data.expires_in}`,
    },
  });
}
