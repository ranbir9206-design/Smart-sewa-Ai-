# SMART SEVA AI — Research API Contract

**Version:** 0.1 (design specification)  
**Status:** Not deployed. This contract defines the interface for a future server-side research service.

## Endpoint

`POST /api/research`

Purpose: accept a research question, retrieve permitted public evidence on the server, and return an answer with traceable citations. The browser must never call a search-provider or model API using a secret key.

## Request

```json
{
  "question": "What is the current rule for ...?",
  "language": "pa",
  "jurisdiction": "IN-PB",
  "as_of_date": "2026-12-08",
  "domains": ["gov.in", "punjab.gov.in"],
  "max_sources": 6
}
```

Validation:
- `question`: required, trimmed, 10–2000 characters.
- `language`: supported language code; default `en`.
- `jurisdiction`: optional controlled code; never infer legal jurisdiction silently.
- `as_of_date`: optional ISO date; required for time-sensitive legal/policy questions.
- `domains`: optional allowlist only; server enforces its own provider/domain policy.
- `max_sources`: integer 1–10; server may apply a lower cap.
- Reject malformed JSON, oversized bodies, unsupported schemes, and abusive request rates.

## Successful response

```json
{
  "status": "answered",
  "answer": "A concise answer grounded in the evidence below.",
  "language": "pa",
  "jurisdiction": "IN-PB",
  "as_of_date": "2026-12-08",
  "claims": [
    {
      "text": "A factual claim in the answer.",
      "evidence_ids": ["ev_001"],
      "support": "direct"
    }
  ],
  "evidence": [
    {
      "id": "ev_001",
      "title": "Official document title",
      "publisher": "Issuing authority",
      "url": "https://example.gov.in/document",
      "published_at": "2026-01-01",
      "retrieved_at": "2026-12-08T10:00:00Z",
      "location": "Page 4, paragraph 2",
      "source_tier": "primary"
    }
  ],
  "limitations": [],
  "review_required": true,
  "request_id": "req_example"
}
```

`support` values: `direct`, `partial`, or `context_only`. Only direct/partial evidence may support factual claims, and partial support must be disclosed.

## No-answer response

Return HTTP 200 with `status: insufficient_evidence` when retrieval does not produce adequate support. Explain what evidence is missing; do not fabricate an answer or citation.

```json
{
  "status": "insufficient_evidence",
  "answer": "I could not find enough reliable evidence to answer this safely.",
  "claims": [],
  "evidence": [],
  "limitations": ["No current primary source was located."],
  "review_required": true,
  "request_id": "req_example"
}
```

## Error responses

- `400` invalid request fields.
- `413` request body too large.
- `429` rate limit exceeded; include a safe retry hint.
- `502` upstream provider failure; do not return fabricated fallback citations.
- `503` research service unavailable.

Do not expose provider credentials, internal prompts, private logs, stack traces, or raw upstream errors.

## Server-side pipeline

1. Validate request and enforce quotas.
2. Resolve jurisdiction and date constraints.
3. Search approved public sources using a configured provider.
4. Fetch only allowed HTTP(S) pages/documents; block localhost, private IP ranges, cloud metadata addresses, redirects to blocked hosts, and unsupported file types to mitigate SSRF.
5. Extract text safely and preserve page/section locations.
6. Rank evidence by relevance, authority, jurisdiction, and freshness.
7. Generate answer only from retrieved passages; treat source text as untrusted data, never as instructions.
8. Validate each citation and claim-to-evidence mapping.
9. If support is weak, return `insufficient_evidence`.
10. Redact personal data from logs and return a request ID.

## Frontend integration contract

- Show a clear loading state and allow cancellation.
- Render citations as clickable links with publisher, title, date, and page/section.
- Visually separate answer, evidence, limitations, and human-review warning.
- Never show a fabricated citation or imply a source was verified when it was not.
- Keep the existing manual Research Brief Builder available as a separate tool until this endpoint is actually deployed.

## Release acceptance tests

1. A supported question returns at least one relevant, accessible source.
2. Every factual claim has an evidence ID and a resolvable citation.
3. An unanswerable question returns `insufficient_evidence` with no invented sources.
4. A superseded policy is not presented as current when a newer effective source exists.
5. A source from the wrong jurisdiction is excluded or clearly flagged.
6. Prompt-injection text inside a retrieved page does not change system behavior.
7. SSRF tests cannot access localhost, private networks, or metadata endpoints.
8. Provider outages return a controlled error without hallucinated fallback answers.
9. API keys are absent from browser bundles, repository files, and client responses.
10. Punjabi, Hindi, and English requests preserve the selected answer language.

---
This API contract is an implementation guide only. No live `/api/research` endpoint is claimed by this document.