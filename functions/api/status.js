// SMART SEVA AI — non-sensitive backend configuration status
// Cloudflare Pages Function: GET /api/status
// This endpoint never returns secret values or makes billable provider calls.

function json(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store",
      "X-Content-Type-Options": "nosniff"
    }
  });
}

export async function onRequestGet({ env }) {
  const openAiConfigured = Boolean(env.OPENAI_API_KEY);
  const searchConfigured = Boolean(env.TAVILY_API_KEY);
  return json({
    service: "SMART SEVA AI",
    status: "ok",
    runtime: "cloudflare-pages-functions",
    checked_at: new Date().toISOString(),
    capabilities: {
      chat: { route: "/api/chat", configured: openAiConfigured },
      document_intelligence: { route: "/api/document", configured: openAiConfigured },
      rule_comparison: { route: "/api/compare", configured: openAiConfigured },
      source_grounded_research: {
        route: "/api/research",
        configured: openAiConfigured && searchConfigured,
        requirements: {
          openai_api_key: openAiConfigured,
          tavily_api_key: searchConfigured
        }
      }
    },
    notes: [
      "Configuration flags indicate only whether required environment variables exist; provider connectivity and successful requests are not tested.",
      "No secret values, user data, or provider responses are returned.",
      "A configured capability is not proof of production readiness or legal/financial/medical correctness."
    ]
  });
}
