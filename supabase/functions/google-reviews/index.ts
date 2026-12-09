import { corsHeaders } from "npm:@supabase/supabase-js@2/cors";

const GATEWAY_URL = "https://connector-gateway.lovable.dev/google_business_profile";
const REVIEWS_PATH =
  "/my_business/v4/accounts/100097399291088288577/locations/13906056355293349577/reviews";
const STARS: Record<string, number> = { ONE: 1, TWO: 2, THREE: 3, FOUR: 4, FIVE: 5 };
const CACHE_MS = 60 * 60 * 1000;

let cache: { at: number; body: string } | null = null;

const clean = (text = "") => text.split(/\n*\(Translated by Google\)/)[0].replace(/^\(Original\)\n?/, "").trim();

async function fetchAll() {
  const lovableKey = Deno.env.get("LOVABLE_API_KEY");
  const connKey = Deno.env.get("GOOGLE_BUSINESS_PROFILE_API_KEY");
  if (!lovableKey || !connKey) throw new Error("Missing Google Business Profile credentials");
  const reviews: any[] = [];
  let pageToken = "";
  let meta: { averageRating?: number; totalReviewCount?: number } = {};
  for (let i = 0; i < 10; i++) {
    const url = new URL(GATEWAY_URL + REVIEWS_PATH);
    url.searchParams.set("pageSize", "50");
    if (pageToken) url.searchParams.set("pageToken", pageToken);
    let res: Response | null = null;
    for (let attempt = 0; attempt < 3; attempt++) {
      res = await fetch(url, { headers: { Authorization: `Bearer ${lovableKey}`, "X-Connection-Api-Key": connKey } });
      if (res.status < 500) break;
      await new Promise((r) => setTimeout(r, 400 * 2 ** attempt));
    }
    if (!res!.ok) throw new Error(`[${res!.status}]: ${await res!.text()}`);
    const data = await res!.json();
    meta = { averageRating: data.averageRating, totalReviewCount: data.totalReviewCount };
    reviews.push(...(data.reviews ?? []));
    if (!data.nextPageToken) break;
    pageToken = data.nextPageToken;
  }
  const items = reviews
    .map((r) => ({
      id: r.reviewId,
      author: r.reviewer?.displayName ?? "Client Google",
      photo: r.reviewer?.profilePhotoUrl ?? null,
      rating: STARS[r.starRating] ?? 0,
      text: clean(r.comment),
      date: r.createTime,
    }))
    .filter((r) => r.rating >= 4 && r.text.length > 0);
  return JSON.stringify({ ...meta, reviews: items });
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });
  if (req.method !== "GET" && req.method !== "POST") {
    return new Response(JSON.stringify({ error: "Method not allowed" }), { status: 405, headers: { ...corsHeaders, "Content-Type": "application/json" } });
  }
  try {
    if (!cache || Date.now() - cache.at > CACHE_MS) cache = { at: Date.now(), body: await fetchAll() };
    return new Response(cache.body, { headers: { ...corsHeaders, "Content-Type": "application/json", "Cache-Control": "public, max-age=900" } });
  } catch (e) {
    console.error("google-reviews failed:", e);
    if (cache) return new Response(cache.body, { headers: { ...corsHeaders, "Content-Type": "application/json" } });
    return new Response(JSON.stringify({ error: "Impossible de charger les avis Google" }), { status: 502, headers: { ...corsHeaders, "Content-Type": "application/json" } });
  }
});
