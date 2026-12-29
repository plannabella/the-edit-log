// Sends you to TikTok to approve access
export function GET() {
  const state = crypto.randomUUID();
  const params = new URLSearchParams({
    client_key: process.env.TIKTOK_CLIENT_KEY!,
    redirect_uri: process.env.TIKTOK_REDIRECT_URI!,
    response_type: "code",
    scope: "user.info.basic,video.list",
    state,
  });
  return new Response(null, {
    status: 302,
    headers: {
      Location: `https://www.tiktok.com/v2/auth/authorize/?${params}`,
      "Set-Cookie": `tt_state=${state}; HttpOnly; Secure; SameSite=Lax; Path=/; Max-Age=600`,
    },
  });
}
