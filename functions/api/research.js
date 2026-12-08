// SMART SEVA AI — source-grounded research endpoint
// Cloudflare Pages Function: POST /api/research
// Required server-side secrets: TAVILY_API_KEY and OPENAI_API_KEY.

const MAX_BODY_BYTES = 12000;
const MAX_QUESTION_CHARS = 2000;
const TRUSTED_DOMAIN_SUFFIXES = [
  "gov.in", "nic.in", "india.gov.in", "punjab.gov.in",
  "rbi.org.in", "sebi.gov.in", "irdai.gov.in", "pfrda.org.in",
  "nseindia.com", "bseindia.com", "epfindia.gov.in", "esic.gov.in",
  "indiacode.nic.in", "legislative.gov.in", "sci.gov.in"
];
const corsHeaders = {
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type",
  "Access-Control-Max-Age": "86400",
  "Vary": "Origin"
};

function json(data, status, origin) {
  const headers = { ...corsHeaders, "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" };
  if (origin) headers["Access-Control-Allow-Origin"] = origin;
  return new Response(JSON.stringify(data), { status, headers });
}

function allowedOrigin(request, env) {
  const origin = request.headers.get("Origin");
  if (!origin) return "";
  const sameOrigin = new URL(request.url).origin;
  const configured = (env.ALLOWED_ORIGINS || "").split(",").map(x => x.trim()).filter(Boolean);
  return origin === sameOrigin || configured.includes(origin) ? origin : null;
}

function isOfficialCandidate(rawUrl) {
  try {
    const parsed = new URL(rawUrl);
    if (parsed.protocol !== "https:") return false;
    const host = parsed.hostname.toLowerCase();
    return TRUSTED_DOMAIN_SUFFIXES.some(domain => host === domain || host.endsWith("." + domain));
  } catch {
    return false;
  }
}

function cleanText(value, max) {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

function validDate(value) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(value + "T00:00:00Z");
  return !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === value;
}

async function parseBody(request) {
  const declared = Number(request.headers.get("Content-Length") || 0);
  if (declared > MAX_BODY_BYTES) return { error: "Request is too large.", status: 413 };
  const bytes = await request.arrayBuffer();
  if (bytes.byteLength > MAX_BODY_BYTES) return { error: "Request is too large.", status: 413 };
  try {
    return { body: JSON.parse(new TextDecoder().decode(bytes)) };
  } catch {
    return { error: "Invalid JSON request.", status: 400 };
  }
}

export async function onRequestOptions({ request, env }) {
  const origin = allowedOrigin(request, env);
  if (origin === null) return new Response(null, { status: 403 });
  return new Response(null, {
    status: 204,
    headers: { ...corsHeaders, ...(origin ? { "Access-Control-Allow-Origin": origin } : {}) }
  });
}

export async function onRequestPost({ request, env }) {
  const origin = allowedOrigin(request, env);
  if (origin === null) return json({ status: "error", error: "Origin is not allowed." }, 403);
  if (!env.TAVILY_API_KEY || !env.OPENAI_API_KEY) {
    return json({ status: "not_configured", error: "Research service is not configured. Add TAVILY_API_KEY and OPENAI_API_KEY as server-side secrets." }, 503, origin);
  }

  try {
    const parsed = await parseBody(request);
    if (parsed.error) return json({ status: "error", error: parsed.error }, parsed.status, origin);
    const body = parsed.body && typeof parsed.body === "object" && !Array.isArray(parsed.body) ? parsed.body : {};
    const question = cleanText(body.question, MAX_QUESTION_CHARS);
    const language = ["pa", "hi", "en"].includes(body.language) ? body.language : "en";
    const jurisdiction = cleanText(body.jurisdiction, 80);
    const asOfDate = cleanText(body.as_of_date, 10);
    const requestedSources = Number.parseInt(body.max_sources, 10);
    const maxSources = Number.isFinite(requestedSources) ? Math.min(6, Math.max(1, requestedSources)) : 5;

    if (question.length < 10) return json({ status: "error", error: "Please enter a research question of at least 10 characters." }, 400, origin);
    if (asOfDate && !validDate(asOfDate)) return json({ status: "error", error: "as_of_date must be a real calendar date in YYYY-MM-DD format." }, 400, origin);

    const languageName = language === "pa" ? "Punjabi" : language === "hi" ? "Hindi" : "English";
    const searchQuery = [question, jurisdiction, asOfDate ? "applicable on " + asOfDate : ""].filter(Boolean).join(" ");
    const searchResponse = await fetch("https://api.tavily.com/search", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ api_key: env.TAVILY_API_KEY, query: searchQuery, search_depth: "advanced", max_results: Math.min(12, maxSources * 2), include_answer: false, include_raw_content: false })
    });
    if (!searchResponse.ok) return json({ status: "provider_error", error: "Search provider request failed. No research answer was generated." }, 502, origin);

    const searchData = await searchResponse.json();
    const results = Array.isArray(searchData.results) ? searchData.results : [];
    const candidates = results.map(item => ({
      title: cleanText(item.title, 240),
      url: typeof item.url === "string" && /^https:\/\//i.test(item.url) ? item.url : "",
      content: cleanText(item.content, 2200),
      score: typeof item.score === "number" ? item.score : null
    })).filter(item => item.url && item.content);
    candidates.sort((a, b) => {
      const officialDifference = Number(isOfficialCandidate(b.url)) - Number(isOfficialCandidate(a.url));
      if (officialDifference !== 0) return officialDifference;
      return (b.score ?? 0) - (a.score ?? 0);
    });
    const evidence = candidates.slice(0, maxSources).map((item, index) => ({
      id: "S" + (index + 1),
      ...item,
      official_candidate: isOfficialCandidate(item.url)
    }));
