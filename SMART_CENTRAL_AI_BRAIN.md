# SMART SEVA AI — Central AI Brain

## What changed
The existing `POST /api/chat` Cloudflare Pages Function has been upgraded from a single generic prompt to a domain-aware central assistant.

It classifies each incoming question into one or more topic areas:
- Employee services and HR
- Law and public services
- Business and companies
- Agriculture and farming
- Share-market education
- Music and film
- Education and careers
- Future technology
- General questions

It then adds topic-specific guardrails to the AI instructions. The API response includes `domains` and `mode` metadata alongside the answer.

## Reliability and safety controls added
- Maximum request body size is enforced after reading the actual body.
- Message length is limited to 4,000 characters.
- JSON parse errors return a controlled 400 response.
- Conversation history is optional, role-validated, limited to eight messages and capped in total characters.
- Browser origins are restricted to the same origin or entries explicitly listed in the server-side `ALLOWED_ORIGINS` setting.
- API keys remain server-side.
- Responses are marked `no-store`.
- The assistant is instructed not to invent legal rules, official figures, current market prices, agricultural advisories or citations.
- High-impact topics receive additional uncertainty and professional-review guidance.

## Request shape
```json
{
  "message": "Explain the basics of an index fund",
  "language": "en",
  "history": [
    { "role": "user", "content": "I am new to investing." },
    { "role": "assistant", "content": "I can explain the basics." }
  ]
}
```

## Response shape
```json
{
  "reply": "Educational explanation...",
  "domains": ["share_market"],
  "mode": "central_ai_assistant"
}
```

## Important limitations
- This is domain-aware prompt routing, not a fully autonomous multi-agent system.
- The chat endpoint does not itself browse the web or retrieve official documents. Use the separate research endpoint for source-grounded research when deployed and configured.
- Domain classification is heuristic and may miss ambiguous or multilingual phrasing.
- No database-backed memory, user accounts, tool execution, live market feeds, company databases or farm sensor integrations are included.
- No rate limiter is implemented in this endpoint; configure edge/WAF rate limiting before public production.
- No end-to-end deployment or live AI test is claimed by this code change.

## Deployment requirements
- Deploy as a Cloudflare Pages project with Functions enabled.
- Configure `OPENAI_API_KEY` as a server-side secret and optionally `OPENAI_MODEL`.
- If the frontend is served from a different origin, add that exact origin to `ALLOWED_ORIGINS`; same-origin requests do not need this setting.
- Configure rate limiting and monitor latency, errors, cost and abuse before broad release.
- Test Punjabi, Hindi and English, malformed requests, oversized bodies, each domain, ambiguous questions and high-impact prompts before production.

## Next engineering steps
1. Add a real retrieval layer that supplies official sources and citations to the central assistant.
2. Add rate limiting, authentication/abuse controls and observability.
3. Create automated endpoint tests using mocked provider responses.
4. Measure latency and cost, then tune model routing based on evaluation results.
